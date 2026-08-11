"use client";

import * as React from "react";
import { CoverImage } from "./CoverImage";
import { Badge } from "@/components/ui/Badge";
import { PlayButton } from "@/components/ui/PlayButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useAudioStore } from "@/stores/useAudioStore";
import {
  DEMO_AUDIO_TRACKS,
  DEFAULT_DEMO_TRACK,
} from "@/features/player/data/demo-audio";

export interface HorizontalBookCardProps {
  id: string;
  title: string;
  authorName?: string;
  narratorName?: string;
  coverImageUrl?: string | null;
  categoryName?: string;
  durationFormatted?: string;
  progressPercentage?: number;
  isPlaying?: boolean;
  onPlayClick?: (id: string) => void;
  onCardClick?: (id: string) => void;
  className?: string;
}

export const HorizontalBookCard: React.FC<HorizontalBookCardProps> = ({
  id,
  title,
  authorName,
  narratorName,
  coverImageUrl,
  categoryName,
  durationFormatted,
  progressPercentage,
  isPlaying: isPlayingProp,
  onPlayClick,
  onCardClick,
  className = "",
}) => {
  const currentTrack = useAudioStore((s) => s.currentTrack);
  const playbackState = useAudioStore((s) => s.playbackState);
  const playTrack = useAudioStore((s) => s.playTrack);
  const togglePlayPause = useAudioStore((s) => s.togglePlayPause);

  const isCurrent = currentTrack?.id === id;
  const isPlaying =
    isPlayingProp !== undefined
      ? isPlayingProp
      : isCurrent && playbackState === "playing";

  const handlePlayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onPlayClick) {
      onPlayClick(id);
      return;
    }

    if (isCurrent) {
      togglePlayPause();
    } else {
      const demoTrack = DEMO_AUDIO_TRACKS[id] || {
        ...DEFAULT_DEMO_TRACK,
        id,
        title,
        artist: authorName || "Buddha Audio",
        narrator: narratorName,
        categoryName: categoryName || "Audiobook",
      };
      playTrack(demoTrack);
    }
  };

  return (
    <div
      onClick={() => onCardClick?.(id)}
      className={`group relative flex items-center justify-between gap-4 p-3 rounded-2xl bg-parchment-subtle border border-border-subtle hover:border-amber-300/80 transition-all duration-200 cursor-pointer select-none ${className}`}
    >
      {/* Left: Cover & Info */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
        <CoverImage
          src={coverImageUrl}
          alt={title}
          title={title}
          size="md"
          className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 shadow-xs"
        />

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2">
            {categoryName && (
              <Badge variant="saffron" size="sm">
                {categoryName}
              </Badge>
            )}
            {durationFormatted && (
              <span className="text-[11px] text-stone-500 font-mono hidden sm:inline">
                {durationFormatted}
              </span>
            )}
          </div>

          <h4 className="text-sm sm:text-base font-serif font-semibold text-charcoal group-hover:text-saffron transition-colors truncate">
            {title}
          </h4>

          {authorName && (
            <p className="text-xs text-charcoal-muted truncate">
              {authorName}
              {narratorName ? ` • ${narratorName}` : ""}
            </p>
          )}

          {progressPercentage !== undefined && (
            <div className="pt-1 max-w-xs">
              <ProgressBar
                progressPercentage={progressPercentage}
                height="sm"
              />
            </div>
          )}
        </div>
      </div>

      {/* Right: Play Button */}
      <div className="shrink-0">
        <PlayButton
          size="md"
          isPlaying={isPlaying}
          ariaLabel={`Play ${title}`}
          onClick={handlePlayToggle}
        />
      </div>
    </div>
  );
};
