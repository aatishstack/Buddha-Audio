"use client";

import * as React from "react";
import { CoverImage } from "./CoverImage";
import { Badge } from "@/components/ui/Badge";
import { PlayButton } from "@/components/ui/PlayButton";
import { ProgressBar } from "@/components/ui/ProgressBar";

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
  isPlaying = false,
  onPlayClick,
  onCardClick,
  className = "",
}) => {
  return (
    <div
      onClick={() => onCardClick?.(id)}
      className={`group flex items-center gap-3.5 p-3 rounded-2xl bg-parchment-subtle border border-border-subtle hover:border-amber-700/30 transition-all cursor-pointer ${className}`}
    >
      <CoverImage
        src={coverImageUrl}
        alt={title}
        title={title}
        size="sm"
        className="w-16 sm:w-20"
      />

      <div className="flex-1 min-w-0">
        {categoryName && (
          <div className="mb-1">
            <Badge variant="saffron" size="sm">
              {categoryName}
            </Badge>
          </div>
        )}

        <h4 className="text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors truncate">
          {title}
        </h4>

        <div className="text-xs text-charcoal-muted truncate mt-0.5">
          {authorName && <span>{authorName}</span>}
          {narratorName && (
            <span className="opacity-80"> • Narrated by {narratorName}</span>
          )}
        </div>

        {typeof progressPercentage === "number" && progressPercentage > 0 && (
          <div className="mt-2 max-w-xs">
            <ProgressBar progressPercentage={progressPercentage} height="sm" />
          </div>
        )}

        {durationFormatted && (
          <span className="text-[11px] text-stone-500 mt-1 inline-block font-mono">
            {durationFormatted}
          </span>
        )}
      </div>

      <div className="shrink-0">
        <PlayButton
          size="sm"
          isPlaying={isPlaying}
          ariaLabel={`Play ${title}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlayClick?.(id);
          }}
        />
      </div>
    </div>
  );
};
