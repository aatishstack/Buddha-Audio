"use client";

import * as React from "react";
import { CoverImage } from "./CoverImage";
import { Badge } from "@/components/ui/Badge";
import { PlayButton } from "@/components/ui/PlayButton";

export interface BookCardProps {
  id: string;
  title: string;
  authorName?: string;
  coverImageUrl?: string | null;
  categoryName?: string;
  durationFormatted?: string;
  isPlaying?: boolean;
  onPlayClick?: (id: string) => void;
  onCardClick?: (id: string) => void;
  className?: string;
}

export const BookCard: React.FC<BookCardProps> = ({
  id,
  title,
  authorName,
  coverImageUrl,
  categoryName,
  durationFormatted,
  isPlaying = false,
  onPlayClick,
  onCardClick,
  className = "",
}) => {
  return (
    <div
      onClick={() => onCardClick?.(id)}
      className={`group relative flex flex-col w-36 sm:w-44 cursor-pointer select-none ${className}`}
    >
      <div className="relative mb-2 sm:mb-2.5">
        <CoverImage
          src={coverImageUrl}
          alt={title}
          title={title}
          size="lg"
          className="w-full shadow-xs transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.015]"
        />
        <div className="absolute bottom-2 right-2 opacity-90 transition-opacity group-hover:opacity-100">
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

      {categoryName && (
        <div className="mb-1">
          <Badge variant="saffron" size="sm">
            {categoryName}
          </Badge>
        </div>
      )}

      <h4 className="text-base font-serif font-semibold text-charcoal group-hover:text-saffron transition-colors line-clamp-2 leading-snug">
        {title}
      </h4>

      {authorName && (
        <p className="text-xs text-charcoal-muted line-clamp-1 mt-0.5">
          {authorName}
        </p>
      )}

      {durationFormatted && (
        <span className="text-[11px] text-stone-500 mt-1 font-mono">
          {durationFormatted}
        </span>
      )}
    </div>
  );
};
