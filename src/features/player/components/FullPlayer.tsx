"use client";

import * as React from "react";
import { useAudioStore } from "@/stores/useAudioStore";
import { formatTime } from "@/lib/audio";
import { CoverImage } from "@/features/books/components/CoverImage";
import { PlayButton } from "@/components/ui/PlayButton";
import { IconButton } from "@/components/ui/IconButton";
import { Badge } from "@/components/ui/Badge";
import {
  ChevronDown,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Repeat,
  Repeat1,
  Moon,
  ListMusic,
  AlertCircle,
} from "lucide-react";

export const FullPlayer: React.FC = () => {
  const isFullPlayerOpen = useAudioStore((s) => s.isFullPlayerOpen);
  const closeFullPlayer = useAudioStore((s) => s.closeFullPlayer);
  const currentTrack = useAudioStore((s) => s.currentTrack);
  const currentChapter = useAudioStore((s) => s.currentChapter);
  const playbackState = useAudioStore((s) => s.playbackState);
  const currentTime = useAudioStore((s) => s.currentTime);
  const duration = useAudioStore((s) => s.duration);
  const playbackRate = useAudioStore((s) => s.playbackRate);
  const repeatMode = useAudioStore((s) => s.repeatMode);
  const sleepTimerOption = useAudioStore((s) => s.sleepTimerOption);
  const sleepTimerRemaining = useAudioStore((s) => s.sleepTimerRemaining);
  const error = useAudioStore((s) => s.error);

  const togglePlayPause = useAudioStore((s) => s.togglePlayPause);
  const seek = useAudioStore((s) => s.seek);
  const seekBy = useAudioStore((s) => s.seekBy);
  const next = useAudioStore((s) => s.next);
  const previous = useAudioStore((s) => s.previous);
  const setPlaybackRate = useAudioStore((s) => s.setPlaybackRate);
  const setRepeatMode = useAudioStore((s) => s.setRepeatMode);
  const setSleepTimer = useAudioStore((s) => s.setSleepTimer);
  const setChapter = useAudioStore((s) => s.setChapter);

  const [showChapters, setShowChapters] = React.useState(false);
  const [showSpeedMenu, setShowSpeedMenu] = React.useState(false);
  const [showSleepMenu, setShowSleepMenu] = React.useState(false);

  if (!isFullPlayerOpen || !currentTrack) return null;

  const isPlaying = playbackState === "playing";
  const trackDuration = duration || currentTrack.duration || 1;

  const speeds = [0.75, 1.0, 1.25, 1.5, 1.75, 2.0];
  const sleepOptions: { label: string; value: typeof sleepTimerOption }[] = [
    { label: "Off", value: "off" },
    { label: "15 minutes", value: 15 },
    { label: "30 minutes", value: 30 },
    { label: "45 minutes", value: 45 },
    { label: "60 minutes", value: 60 },
    { label: "End of chapter", value: "end_of_chapter" },
  ];

  const handleRepeatToggle = () => {
    if (repeatMode === "off") setRepeatMode("all");
    else if (repeatMode === "all") setRepeatMode("one");
    else setRepeatMode("off");
  };

  return (
    <div className="fixed inset-0 z-50 bg-parchment flex flex-col justify-between p-4 sm:p-8 overflow-y-auto antialiased select-none animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Top Bar Header */}
      <div className="flex items-center justify-between gap-4 max-w-xl mx-auto w-full">
        <IconButton
          aria-label="Collapse player"
          variant="ghost"
          size="md"
          onClick={closeFullPlayer}
        >
          <ChevronDown size={24} />
        </IconButton>

        <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
          {currentTrack.categoryName || "Audiobook Player"}
        </span>

        {currentTrack.chapters && currentTrack.chapters.length > 0 ? (
          <IconButton
            aria-label="View chapter list"
            variant="ghost"
            size="md"
            onClick={() => setShowChapters(!showChapters)}
          >
            <ListMusic size={20} />
          </IconButton>
        ) : (
          <div className="w-10" />
        )}
      </div>

      {/* Main Content Area */}
      <div className="max-w-xl mx-auto w-full flex-1 flex flex-col items-center justify-center my-6 space-y-6">
        {/* Cover Artwork */}
        <div className="relative w-56 sm:w-72 aspect-[3/4] my-2">
          <CoverImage
            src={currentTrack.coverImageUrl}
            alt={currentTrack.title}
            title={currentTrack.title}
            size="xl"
            priority
            className="shadow-lg border border-border-subtle"
          />
        </div>

        {/* Track Title & Narrator */}
        <div className="text-center space-y-1 max-w-md px-2">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-charcoal leading-tight line-clamp-2">
            {currentTrack.title}
          </h2>
          <p className="text-sm text-charcoal-muted">
            {currentTrack.artist}
            {currentTrack.narrator ? ` • Read by ${currentTrack.narrator}` : ""}
          </p>
          {currentChapter && (
            <Badge variant="saffron" size="sm" className="mt-1">
              {currentChapter.title}
            </Badge>
          )}
        </div>

        {/* Error Alert if any */}
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-100/70 border border-red-200 rounded-xl text-red-800 text-xs max-w-md w-full">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Progress Slider & Timestamps */}
        <div className="w-full space-y-1.5 pt-2">
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={trackDuration}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Audio playback progress slider"
              aria-valuemin={0}
              aria-valuemax={trackDuration}
              aria-valuenow={currentTime}
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(trackDuration)}`}
              className="w-full h-2 bg-parchment-subtle rounded-lg appearance-none cursor-pointer accent-saffron border border-border-subtle"
            />
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-charcoal-muted px-0.5">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(trackDuration)}</span>
          </div>
        </div>

        {/* Main Controls: Previous, -15s, Play/Pause, +15s, Next */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 pt-2">
          <IconButton
            aria-label="Previous track"
            variant="ghost"
            size="md"
            onClick={previous}
          >
            <SkipBack size={22} />
          </IconButton>

          <IconButton
            aria-label="Rewind 15 seconds"
            variant="ghost"
            size="md"
            onClick={() => seekBy(-15)}
          >
            <RotateCcw size={22} />
          </IconButton>

          <PlayButton
            size="lg"
            isPlaying={isPlaying}
            onClick={togglePlayPause}
            ariaLabel={isPlaying ? "Pause audio" : "Play audio"}
          />

          <IconButton
            aria-label="Forward 15 seconds"
            variant="ghost"
            size="md"
            onClick={() => seekBy(15)}
          >
            <RotateCw size={22} />
          </IconButton>

          <IconButton
            aria-label="Next track"
            variant="ghost"
            size="md"
            onClick={next}
          >
            <SkipForward size={22} />
          </IconButton>
        </div>
      </div>

      {/* Bottom Secondary Actions Bar: Speed, Sleep, Repeat */}
      <div className="max-w-xl mx-auto w-full pt-4 border-t border-border-subtle flex items-center justify-between gap-2">
        {/* Speed Selector */}
        <button
          onClick={() => setShowSpeedMenu(!showSpeedMenu)}
          className="px-3 py-1.5 rounded-lg border border-border-subtle text-xs font-mono font-medium text-charcoal hover:bg-parchment-subtle transition-colors flex items-center gap-1"
        >
          <span>{playbackRate}x</span>
        </button>

        {/* Sleep Timer Selector */}
        <button
          onClick={() => setShowSleepMenu(!showSleepMenu)}
          className={`px-3 py-1.5 rounded-lg border border-border-subtle text-xs font-mono font-medium transition-colors flex items-center gap-1.5 ${
            sleepTimerOption !== "off"
              ? "bg-saffron text-white border-saffron"
              : "text-charcoal hover:bg-parchment-subtle"
          }`}
        >
          <Moon size={14} />
          <span>
            {sleepTimerRemaining
              ? formatTime(sleepTimerRemaining)
              : sleepTimerOption === "end_of_chapter"
                ? "End"
                : "Sleep"}
          </span>
        </button>

        {/* Repeat Mode Toggle */}
        <button
          onClick={handleRepeatToggle}
          aria-label={`Repeat mode: ${repeatMode}`}
          className={`p-2 rounded-lg border border-border-subtle transition-colors ${
            repeatMode !== "off"
              ? "bg-saffron text-white border-saffron"
              : "text-charcoal hover:bg-parchment-subtle"
          }`}
        >
          {repeatMode === "one" ? <Repeat1 size={16} /> : <Repeat size={16} />}
        </button>
      </div>

      {/* Chapter Selection Modal */}
      {showChapters && currentTrack.chapters && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-parchment border border-border-subtle rounded-2xl w-full max-w-lg p-5 space-y-4 max-h-[80vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-serif font-semibold text-charcoal">
                Select Chapter
              </h3>
              <IconButton
                aria-label="Close"
                variant="ghost"
                size="sm"
                onClick={() => setShowChapters(false)}
              >
                <ChevronDown size={20} />
              </IconButton>
            </div>

            <div className="divide-y divide-border-subtle">
              {currentTrack.chapters.map((chap) => (
                <button
                  key={chap.id}
                  onClick={() => {
                    setChapter(chap);
                    setShowChapters(false);
                  }}
                  className={`w-full p-3 text-left flex items-center justify-between text-sm transition-colors ${
                    currentChapter?.id === chap.id
                      ? "font-semibold text-saffron bg-amber-100/40"
                      : "text-charcoal hover:bg-parchment-subtle"
                  }`}
                >
                  <span className="font-serif">{chap.title}</span>
                  <span className="font-mono text-xs text-charcoal-muted">
                    {formatTime(chap.startTime)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Speed Selection Modal */}
      {showSpeedMenu && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-parchment border border-border-subtle rounded-2xl w-full max-w-sm p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-serif font-semibold text-charcoal">
                Playback Speed
              </h3>
              <IconButton
                aria-label="Close"
                variant="ghost"
                size="sm"
                onClick={() => setShowSpeedMenu(false)}
              >
                <ChevronDown size={20} />
              </IconButton>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {speeds.map((rate) => (
                <button
                  key={rate}
                  onClick={() => {
                    setPlaybackRate(rate);
                    setShowSpeedMenu(false);
                  }}
                  className={`p-3 rounded-xl border text-sm font-mono font-medium transition-colors ${
                    playbackRate === rate
                      ? "bg-saffron text-white border-saffron"
                      : "bg-parchment-subtle text-charcoal border-border-subtle hover:bg-amber-100/50"
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sleep Timer Selection Modal */}
      {showSleepMenu && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-parchment border border-border-subtle rounded-2xl w-full max-w-sm p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-serif font-semibold text-charcoal">
                Sleep Timer
              </h3>
              <IconButton
                aria-label="Close"
                variant="ghost"
                size="sm"
                onClick={() => setShowSleepMenu(false)}
              >
                <ChevronDown size={20} />
              </IconButton>
            </div>

            <div className="space-y-1.5">
              {sleepOptions.map((opt) => (
                <button
                  key={String(opt.value)}
                  onClick={() => {
                    setSleepTimer(opt.value);
                    setShowSleepMenu(false);
                  }}
                  className={`w-full p-3 rounded-xl border text-sm text-left font-serif transition-colors ${
                    sleepTimerOption === opt.value
                      ? "bg-saffron text-white border-saffron font-semibold"
                      : "bg-parchment-subtle text-charcoal border-border-subtle hover:bg-amber-100/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
