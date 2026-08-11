"use client";

import * as React from "react";
import { PlayButton } from "@/components/ui/PlayButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CoverImage } from "@/features/books/components/CoverImage";
import { ChevronUp, X } from "lucide-react";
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
  className?: string;
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({
  isVisible = true,
  isPlaying = false,
  bookTitle = "The Dhammapada: Verses & Stories",
  chapterTitle = "Chapter 1 — The Twin Verses",
  coverImageUrl,
  progressPercentage = 35,
  onPlayPauseToggle,
  onExpandPlayer,
  onClosePlayer,
  className = "",
}) => {
  if (!isVisible) return null;

  return (
    <div
      className={`fixed bottom-16 md:bottom-0 left-0 right-0 z-40 px-2 sm:px-4 pb-2 sm:pb-3 transition-transform duration-300 pointer-events-none ${className}`}
    >
      <div className="max-w-3xl mx-auto pointer-events-auto">
        <div className="bg-parchment/95 border border-border-subtle rounded-xl shadow-md p-2 sm:p-2.5 flex flex-col gap-1.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            {/* Cover + Info */}
            <div
              onClick={onExpandPlayer}
              className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer group"
            >
              <CoverImage
                src={coverImageUrl}
                alt={bookTitle}
                title={bookTitle}
                size="sm"
                className="w-10 h-10 rounded-lg shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h5 className="text-xs sm:text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors truncate leading-snug">
                  {bookTitle}
                </h5>
                <p className="text-[11px] text-charcoal-muted truncate">
                  {chapterTitle}
                </p>
              </div>
            </div>

            {/* Play & Actions */}
            <div className="flex items-center gap-1 shrink-0">
              <PlayButton
                size="sm"
                isPlaying={isPlaying}
                onClick={onPlayPauseToggle}
                ariaLabel={isPlaying ? "Pause" : "Play"}
              />

              <IconButton
                aria-label="Expand player"
                variant="ghost"
                size="sm"
                onClick={onExpandPlayer}
              >
                <ChevronUp size={18} />
              </IconButton>

              {onClosePlayer && (
                <IconButton
                  aria-label="Close player"
                  variant="ghost"
                  size="sm"
                  onClick={onClosePlayer}
                  className="text-stone-400 hover:text-charcoal"
                >
                  <X size={16} />
                </IconButton>
              )}
            </div>
          </div>

          {/* Compact Progress Line */}
          <div className="px-0.5">
            <ProgressBar progressPercentage={progressPercentage} height="sm" />
          </div>
        </div>
      </div>
    </div>
  );
};
