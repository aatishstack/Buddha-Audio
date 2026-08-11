"use client";

import * as React from "react";
import { PlayButton } from "@/components/ui/PlayButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CoverImage } from "@/features/books/components/CoverImage";
import { ChevronUp, SkipBack, SkipForward, X } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

export interface MiniPlayerProps {
  isVisible?: boolean;
  isPlaying?: boolean;
  bookTitle?: string;
  chapterTitle?: string;
  coverImageUrl?: string | null;
  progressPercentage?: number;
  onPlayPauseToggle?: () => void;
  onExpandPlayer?: () => void;
  onClosePlayer?: () => void;
  onSkipBackward?: () => void;
  onSkipForward?: () => void;
  className?: string;
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({
  isVisible = true,
  isPlaying = false,
  bookTitle = "The Dhammapada: Verses & Stories",
  chapterTitle = "Chapter 1 — The Twin Verses (Yamakavagga)",
  coverImageUrl,
  progressPercentage = 35,
  onPlayPauseToggle,
  onExpandPlayer,
  onClosePlayer,
  onSkipBackward,
  onSkipForward,
  className = "",
}) => {
  if (!isVisible) return null;

  return (
    <div
      className={`fixed bottom-16 sm:bottom-0 left-0 right-0 z-40 px-2.5 pb-2 sm:px-4 sm:pb-3 transition-transform duration-300 pointer-events-none ${className}`}
    >
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <div className="bg-parchment border border-border-subtle rounded-2xl shadow-lg p-2.5 sm:p-3 flex flex-col gap-1.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            {/* Left: Cover & Info */}
            <div
              onClick={onExpandPlayer}
              className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer group"
            >
              <CoverImage
                src={coverImageUrl}
                alt={bookTitle}
                title={bookTitle}
                size="sm"
                className="w-11 h-11 rounded-lg shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h5 className="text-xs sm:text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors truncate">
                  {bookTitle}
                </h5>
                <p className="text-[11px] text-charcoal-muted truncate">
                  {chapterTitle}
                </p>
              </div>
            </div>

            {/* Middle/Right: Controls */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <IconButton
                aria-label="Rewind 15 seconds"
                variant="ghost"
                size="sm"
                onClick={onSkipBackward}
                className="hidden sm:inline-flex"
              >
                <SkipBack size={18} />
              </IconButton>

              <PlayButton
                size="sm"
                isPlaying={isPlaying}
                onClick={onPlayPauseToggle}
                ariaLabel={isPlaying ? "Pause" : "Play"}
              />

              <IconButton
                aria-label="Forward 15 seconds"
                variant="ghost"
                size="sm"
                onClick={onSkipForward}
                className="hidden sm:inline-flex"
              >
                <SkipForward size={18} />
              </IconButton>

              <IconButton
                aria-label="Expand player"
                variant="ghost"
                size="sm"
                onClick={onExpandPlayer}
              >
                <ChevronUp size={20} />
              </IconButton>

              {onClosePlayer && (
                <IconButton
                  aria-label="Close player"
                  variant="ghost"
                  size="sm"
                  onClick={onClosePlayer}
                  className="text-stone-400 hover:text-charcoal"
                >
                  <X size={18} />
                </IconButton>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="px-1">
            <ProgressBar progressPercentage={progressPercentage} height="sm" />
          </div>
        </div>
      </div>
    </div>
  );
};
