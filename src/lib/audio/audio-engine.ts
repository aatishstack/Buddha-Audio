import { PlaybackState } from "@/types/audio";
import { clamp } from "./audio-utils";

export interface AudioEngineCallbacks {
  onTimeUpdate?: (currentTime: number) => void;
  onDurationChange?: (duration: number) => void;
  onStateChange?: (state: PlaybackState) => void;
  onEnded?: () => void;
  onError?: (errorMessage: string) => void;
}

export class AudioEngine {
  private static instance: AudioEngine | null = null;
  private audio: HTMLAudioElement | null = null;
  private callbacks: AudioEngineCallbacks = {};
  private currentLoadId = 0;

  private constructor() {
    // Singleton pattern
  }

  public static getInstance(): AudioEngine {
    if (!AudioEngine.instance) {
      AudioEngine.instance = new AudioEngine();
    }
    return AudioEngine.instance;
  }

  private ensureAudioInitialized(): void {
    if (typeof window === "undefined" || this.audio) {
      return;
    }

    try {
      this.audio = new Audio();
      this.audio.preload = "metadata";
      this.attachEventListeners();
    } catch (err) {
      console.error(
        "[AudioEngine] Failed to initialize HTMLAudioElement:",
        err,
      );
    }
  }

  public init(callbacks: AudioEngineCallbacks): void {
    this.callbacks = callbacks;
    this.ensureAudioInitialized();
  }

  public updateCallbacks(callbacks: AudioEngineCallbacks): void {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  private attachEventListeners(): void {
    if (!this.audio) return;

    this.audio.addEventListener("timeupdate", () => {
      if (this.audio) {
        this.callbacks.onTimeUpdate?.(this.audio.currentTime);
      }
    });

    this.audio.addEventListener("durationchange", () => {
      if (this.audio && !isNaN(this.audio.duration)) {
        this.callbacks.onDurationChange?.(this.audio.duration);
      }
    });

    this.audio.addEventListener("playing", () => {
      this.callbacks.onStateChange?.("playing");
    });

    this.audio.addEventListener("pause", () => {
      if (this.audio && !this.audio.ended) {
        this.callbacks.onStateChange?.("paused");
      }
    });

    this.audio.addEventListener("waiting", () => {
      this.callbacks.onStateChange?.("loading");
    });

    this.audio.addEventListener("ended", () => {
      this.callbacks.onStateChange?.("idle");
      this.callbacks.onEnded?.();
    });

    this.audio.addEventListener("error", () => {
      const err = this.audio?.error;
      console.error("[AudioEngine] HTMLAudioElement emitted error:", err);
      let msg = "Unable to play this recording right now.";
      if (err?.code === MediaError.MEDIA_ERR_NETWORK) {
        msg = "Network error. Please check your internet connection.";
      } else if (err?.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED) {
        msg = "The audio format is not supported.";
      }
      this.callbacks.onStateChange?.("error");
      this.callbacks.onError?.(msg);
    });
  }

  public async loadAndPlay(
    url: string,
    volume = 1.0,
    playbackRate = 1.0,
  ): Promise<void> {
    this.ensureAudioInitialized();
    if (!this.audio) {
      console.error(
        "[AudioEngine] Cannot load audio: window is undefined or HTMLAudioElement failed to instantiate.",
      );
      return;
    }

    const loadId = ++this.currentLoadId;
    this.callbacks.onStateChange?.("loading");

    try {
      this.audio.pause();
      this.audio.src = url;
      this.audio.volume = clamp(volume, 0, 1);
      this.audio.playbackRate = clamp(playbackRate, 0.5, 2.5);
      this.audio.currentTime = 0;

      await this.audio.play();

      // Race condition check: ensure no subsequent load request occurred while awaiting play()
      if (this.currentLoadId !== loadId) {
        this.audio.pause();
      }
    } catch (err: unknown) {
      console.error("[AudioEngine] play() Promise rejected for URL:", url, err);
      if (this.currentLoadId === loadId) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        const errMsg =
          err instanceof Error
            ? err.message
            : "Unable to play this recording right now.";
        this.callbacks.onStateChange?.("error");
        this.callbacks.onError?.(errMsg);
      }
    }
  }

  public async play(): Promise<void> {
    this.ensureAudioInitialized();
    if (!this.audio || !this.audio.src) return;
    try {
      await this.audio.play();
    } catch (err) {
      console.error("[AudioEngine] play() error:", err);
      this.callbacks.onStateChange?.("error");
    }
  }

  public pause(): void {
    if (!this.audio) return;
    this.audio.pause();
    this.callbacks.onStateChange?.("paused");
  }

  public seek(seconds: number): void {
    if (!this.audio || isNaN(seconds)) return;
    const clampedTime = clamp(seconds, 0, this.audio.duration || 0);
    this.audio.currentTime = clampedTime;
    this.callbacks.onTimeUpdate?.(clampedTime);
  }

  public setVolume(volume: number): void {
    if (!this.audio) return;
    const clampedVol = clamp(volume, 0, 1);
    this.audio.volume = clampedVol;
  }

  public setPlaybackRate(rate: number): void {
    if (!this.audio) return;
    const clampedRate = clamp(rate, 0.5, 2.5);
    this.audio.playbackRate = clampedRate;
  }

  public getCurrentTime(): number {
    return this.audio?.currentTime || 0;
  }

  public getDuration(): number {
    return this.audio?.duration || 0;
  }
}

export const audioEngine = AudioEngine.getInstance();
