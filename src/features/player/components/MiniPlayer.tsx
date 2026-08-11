"use client";

import * as React from "react";
import { useAudioStore } from "@/stores/useAudioStore";
import { PlayButton } from "@/components/ui/PlayButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CoverImage } from "@/features/books/components/CoverImage";
import { ChevronUp, X, RotateCcw, RotateCw } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { FullPlayer } from "./FullPlayer";

export const MiniPlayer: React.FC = () => {
  const currentTrack = useAudioStore((s) => s.currentTrack);
  const currentChapter = useAudioStore((s) => s.currentChapter);
  const playbackState = useAudioStore((s) => s.playbackState);
  const currentTime = useAudioStore((s) => s.currentTime);
  const duration = useAudioStore((s) => s.duration);
  const togglePlayPause = useAudioStore((s) => s.togglePlayPause);
  const seekBy = useAudioStore((s) => s.seekBy);
  const openFullPlayer = useAudioStore((s) => s.openFullPlayer);
  const clearPlayer = useAudioStore((s) => s.clearPlayer);

  if (!currentTrack) return null;

  const isPlaying = playbackState === "playing";
  const trackDuration = duration || currentTrack.duration || 1;
  const progressPercent = Math.min(
    100,
    Math.max(0, (currentTime / trackDuration) * 100),
  );

  return (
    <>
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-40 px-2 sm:px-4 pb-2 sm:pb-3 transition-transform duration-300 pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto">
          <div className="bg-parchment/95 border border-border-subtle rounded-xl shadow-md p-2 sm:p-2.5 flex flex-col gap-1.5 backdrop-blur-md">
            <div className="flex items-center justify-between gap-3">
              {/* Cover + Info (Click to Expand Full Player) */}
              <div
                onClick={openFullPlayer}
                className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer group"
              >
                <CoverImage
                  src={currentTrack.coverImageUrl}
                  alt={currentTrack.title}
                  title={currentTrack.title}
                  size="sm"
                  className="w-10 h-10 rounded-lg shrink-0 border border-border-subtle"
                />
                <div className="min-w-0 flex-1">
                  <h5 className="text-xs sm:text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors truncate leading-snug">
                    {currentTrack.title}
                  </h5>
                  <p className="text-[11px] text-charcoal-muted truncate">
                    {currentChapter
                      ? currentChapter.title
                      : currentTrack.artist}
                  </p>
                </div>
              </div>

              {/* Action Triggers */}
              <div className="flex items-center gap-1 shrink-0">
                <IconButton
                  aria-label="Rewind 15 seconds"
                  variant="ghost"
                  size="sm"
                  onClick={() => seekBy(-15)}
                  className="hidden sm:inline-flex"
                >
                  <RotateCcw size={16} />
                </IconButton>

                <PlayButton
                  size="sm"
                  isPlaying={isPlaying}
                  onClick={togglePlayPause}
                  ariaLabel={isPlaying ? "Pause" : "Play"}
                />

                <IconButton
                  aria-label="Forward 15 seconds"
                  variant="ghost"
                  size="sm"
                  onClick={() => seekBy(15)}
                  className="hidden sm:inline-flex"
                >
                  <RotateCw size={16} />
                </IconButton>

                <IconButton
                  aria-label="Expand full player"
                  variant="ghost"
                  size="sm"
                  onClick={openFullPlayer}
                >
                  <ChevronUp size={18} />
                </IconButton>

                <IconButton
                  aria-label="Close audio player"
                  variant="ghost"
                  size="sm"
                  onClick={clearPlayer}
                  className="text-stone-400 hover:text-charcoal"
                >
                  <X size={16} />
                </IconButton>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="px-0.5">
              <ProgressBar progressPercentage={progressPercent} height="sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Full Player Modal Overlay */}
      <FullPlayer />
    </>
  );
};
