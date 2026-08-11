"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  AudioTrack,
  AudioChapter,
  PlaybackState,
  RepeatMode,
  SleepTimerOption,
} from "@/types/audio";
import {
  audioEngine,
  AudioSourceResolver,
  MediaSessionManager,
  clamp,
} from "@/lib/audio";

interface AudioStoreState {
  currentTrack: AudioTrack | null;
  currentChapter: AudioChapter | null;
  queue: AudioTrack[];
  currentIndex: number;
  playbackState: PlaybackState;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  repeatMode: RepeatMode;
  sleepTimerOption: SleepTimerOption;
  sleepTimerRemaining: number | null;
  isFullPlayerOpen: boolean;
  error: string | null;

  // Actions
  playTrack: (track: AudioTrack, queue?: AudioTrack[]) => Promise<void>;
  togglePlayPause: () => void;
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  seekBy: (deltaSeconds: number) => void;
  next: () => void;
  previous: () => void;
  setVolume: (volume: number) => void;
  setPlaybackRate: (rate: number) => void;
  setRepeatMode: (mode: RepeatMode) => void;
  setSleepTimer: (option: SleepTimerOption) => void;
  setChapter: (chapter: AudioChapter) => void;
  openFullPlayer: () => void;
  closeFullPlayer: () => void;
  clearPlayer: () => void;
}

let sleepTimerInterval: NodeJS.Timeout | null = null;

export const useAudioStore = create<AudioStoreState>()(
  persist(
    (set, get) => ({
      currentTrack: null,
      currentChapter: null,
      queue: [],
      currentIndex: -1,
      playbackState: "idle",
      currentTime: 0,
      duration: 0,
      volume: 1.0,
      playbackRate: 1.0,
      repeatMode: "off",
      sleepTimerOption: "off",
      sleepTimerRemaining: null,
      isFullPlayerOpen: false,
      error: null,

      playTrack: async (track: AudioTrack, queue?: AudioTrack[]) => {
        const activeQueue =
          queue && queue.length > 0
            ? queue
            : get().queue.length > 0
              ? get().queue
              : [track];
        const index = activeQueue.findIndex((t) => t.id === track.id);

        const playableUrl = AudioSourceResolver.resolveUrl(track);
        if (!playableUrl) {
          set({
            error: "No valid audio source found for this track.",
            playbackState: "error",
          });
          return;
        }

        const initialChapter =
          track.chapters && track.chapters.length > 0
            ? track.chapters[0]
            : null;

        set({
          currentTrack: track,
          currentChapter: initialChapter,
          queue: activeQueue,
          currentIndex: index >= 0 ? index : 0,
          playbackState: "loading",
          error: null,
          duration: track.duration || 0,
        });

        // Initialize audioEngine with reactive store updates
        audioEngine.init({
          onTimeUpdate: (currentTime) => {
            const { currentTrack, duration } = get();
            set({ currentTime });

            // Update MediaSession positioning
            MediaSessionManager.updatePositionState(
              currentTime,
              duration || currentTrack?.duration || 0,
              get().playbackRate,
            );

            // Check chapter boundaries if chapters exist
            if (currentTrack?.chapters && currentTrack.chapters.length > 0) {
              const activeChap = [...currentTrack.chapters]
                .reverse()
                .find((ch) => currentTime >= ch.startTime);
              if (activeChap && activeChap.id !== get().currentChapter?.id) {
                set({ currentChapter: activeChap });
              }
            }
          },

          onDurationChange: (dur) => {
            if (dur > 0) set({ duration: dur });
          },

          onStateChange: (state) => {
            set({ playbackState: state });
          },

          onEnded: () => {
            const { repeatMode, currentTrack } = get();

            if (get().sleepTimerOption === "end_of_chapter") {
              audioEngine.pause();
              set({ sleepTimerOption: "off", sleepTimerRemaining: null });
              return;
            }

            if (repeatMode === "one" && currentTrack) {
              get().seek(0);
              audioEngine.play();
            } else {
              get().next();
            }
          },

          onError: (errMsg) => {
            set({ error: errMsg, playbackState: "error" });
          },
        });

        // Update MediaSession metadata
        MediaSessionManager.updateMetadata(track);
        MediaSessionManager.setActionHandlers({
          onPlay: () => get().play(),
          onPause: () => get().pause(),
          onSeekBackward: () => get().seekBy(-15),
          onSeekForward: () => get().seekBy(15),
          onPreviousTrack: () => get().previous(),
          onNextTrack: () => get().next(),
        });

        // Load & Play
        await audioEngine.loadAndPlay(
          playableUrl,
          get().volume,
          get().playbackRate,
        );
      },

      togglePlayPause: () => {
        const { playbackState, currentTrack } = get();
        if (!currentTrack) return;

        if (playbackState === "playing") {
          get().pause();
        } else {
          get().play();
        }
      },

      play: () => {
        const { currentTrack } = get();
        if (!currentTrack) return;
        audioEngine.play();
      },

      pause: () => {
        audioEngine.pause();
      },

      seek: (seconds: number) => {
        const { duration } = get();
        const clampedSeconds = clamp(seconds, 0, duration || 999999);
        set({ currentTime: clampedSeconds });
        audioEngine.seek(clampedSeconds);
      },

      seekBy: (deltaSeconds: number) => {
        const { currentTime } = get();
        get().seek(currentTime + deltaSeconds);
      },

      next: () => {
        const { queue, currentIndex, repeatMode } = get();
        if (queue.length === 0) return;

        if (currentIndex < queue.length - 1) {
          const nextTrack = queue[currentIndex + 1];
          get().playTrack(nextTrack, queue);
        } else if (repeatMode === "all") {
          const firstTrack = queue[0];
          get().playTrack(firstTrack, queue);
        } else {
          audioEngine.pause();
          set({ playbackState: "idle" });
        }
      },

      previous: () => {
        const { queue, currentIndex, currentTime } = get();
        if (queue.length === 0) return;

        // If current playback > 5s, restart current track
        if (currentTime > 5) {
          get().seek(0);
          return;
        }

        if (currentIndex > 0) {
          const prevTrack = queue[currentIndex - 1];
          get().playTrack(prevTrack, queue);
        } else {
          get().seek(0);
        }
      },

      setVolume: (volume: number) => {
        const clampedVol = clamp(volume, 0, 1);
        set({ volume: clampedVol });
        audioEngine.setVolume(clampedVol);
      },

      setPlaybackRate: (rate: number) => {
        const clampedRate = clamp(rate, 0.5, 2.5);
        set({ playbackRate: clampedRate });
        audioEngine.setPlaybackRate(clampedRate);
      },

      setRepeatMode: (mode: RepeatMode) => {
        set({ repeatMode: mode });
      },

      setSleepTimer: (option: SleepTimerOption) => {
        if (sleepTimerInterval) {
          clearInterval(sleepTimerInterval);
          sleepTimerInterval = null;
        }

        if (option === "off" || option === "end_of_chapter") {
          set({ sleepTimerOption: option, sleepTimerRemaining: null });
          return;
        }

        const durationInSeconds = option * 60;
        set({
          sleepTimerOption: option,
          sleepTimerRemaining: durationInSeconds,
        });

        sleepTimerInterval = setInterval(() => {
          const { sleepTimerRemaining } = get();
          if (sleepTimerRemaining === null || sleepTimerRemaining <= 1) {
            if (sleepTimerInterval) clearInterval(sleepTimerInterval);
            sleepTimerInterval = null;
            audioEngine.pause();
            set({ sleepTimerOption: "off", sleepTimerRemaining: null });
          } else {
            set({ sleepTimerRemaining: sleepTimerRemaining - 1 });
          }
        }, 1000);
      },

      setChapter: (chapter: AudioChapter) => {
        set({ currentChapter: chapter });
        get().seek(chapter.startTime);
      },

      openFullPlayer: () => set({ isFullPlayerOpen: true }),
      closeFullPlayer: () => set({ isFullPlayerOpen: false }),

      clearPlayer: () => {
        audioEngine.pause();
        set({
          currentTrack: null,
          currentChapter: null,
          playbackState: "idle",
          currentTime: 0,
          duration: 0,
          isFullPlayerOpen: false,
          error: null,
        });
      },
    }),
    {
      name: "buddha_audio_player_settings",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : ({} as Storage),
      ),
      partialize: (state) => ({
        volume: state.volume,
        playbackRate: state.playbackRate,
        repeatMode: state.repeatMode,
      }),
    },
  ),
);
