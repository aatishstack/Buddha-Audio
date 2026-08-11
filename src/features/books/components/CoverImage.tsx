"use client";

import * as React from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";

export interface CoverImageProps {
  src?: string | null;
  alt: string;
  title?: string;
  aspectRatio?: "portrait" | "square";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  priority?: boolean;
}

export const CoverImage: React.FC<CoverImageProps> = ({
  src,
  alt,
  title,
  aspectRatio = "portrait",
  size = "md",
  className = "",
  priority = false,
}) => {
  const [imageError, setImageError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  const aspectRatioClass =
    aspectRatio === "square" ? "aspect-square" : "aspect-[3/4]";

  const sizeClasses = {
    sm: "w-16 sm:w-20",
    md: "w-24 sm:w-28",
    lg: "w-36 sm:w-44",
    xl: "w-48 sm:w-56",
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-parchment-subtle border border-border-subtle shadow-sm shrink-0 select-none ${aspectRatioClass} ${sizeClasses[size]} ${className}`}
    >
      {src && !imageError ? (
        <>
          {isLoading && (
            <div className="absolute inset-0 bg-stone-200/80 animate-pulse z-10" />
          )}
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 120px, (max-width: 1024px) 180px, 240px"
            priority={priority}
            className={`object-cover transition-opacity duration-300 ${
              isLoading ? "opacity-0" : "opacity-100"
            }`}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setImageError(true);
            }}
          />
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center bg-gradient-to-br from-amber-100/60 to-stone-200/80 text-charcoal-muted">
          <BookOpen className="w-6 h-6 text-saffron mb-1" />
          <span className="text-[11px] font-serif font-medium line-clamp-2 leading-tight">
            {title || alt}
          </span>
        </div>
      )}
    </div>
  );
};
