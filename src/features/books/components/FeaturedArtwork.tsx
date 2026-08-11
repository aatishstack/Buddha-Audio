import * as React from "react";

export interface FeaturedArtworkProps {
  className?: string;
}

export const FeaturedArtwork: React.FC<FeaturedArtworkProps> = ({
  className = "",
}) => {
  return (
    <div
      className={`relative w-52 sm:w-64 aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-amber-300/40 bg-gradient-to-b from-amber-100 via-amber-200/60 to-stone-900 text-stone-900 flex flex-col justify-between p-6 select-none ${className}`}
    >
      {/* Decorative Warm Rays & Halo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(251,191,36,0.35),transparent_70%)]" />

      {/* Header Label */}
      <div className="relative z-10 text-center">
        <span className="text-[10px] uppercase font-semibold tracking-widest text-amber-800/90 block">
          Pali Canon Translation
        </span>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-950 tracking-tight mt-1 leading-tight">
          The Dhammapada
        </h3>
        <p className="text-xs font-serif italic text-amber-900/80 mt-0.5">
          Path of Wisdom
        </p>
      </div>

      {/* Center Buddha Silhouette & Lotus Graphic */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto py-4">
        {/* Subtle Halo Circle */}
        <div className="w-20 h-20 rounded-full border border-amber-500/40 bg-amber-300/20 flex items-center justify-center shadow-inner">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            className="w-12 h-12 text-amber-800/90"
          >
            {/* Stylized Buddha Silhouette */}
            <circle cx="50" cy="35" r="14" fill="currentColor" />
            <path
              d="M50 12 C52 16 48 18 50 21 C52 18 48 16 50 12 Z"
              fill="currentColor"
            />
            <path
              d="M25 75 C25 55, 38 48, 50 48 C62 48, 75 55, 75 75 C68 82, 32 82, 25 75 Z"
              fill="currentColor"
            />
            {/* Lotus Base */}
            <path
              d="M20 78 Q50 92 80 78 Q50 84 20 78 Z"
              fill="currentColor"
              opacity="0.8"
            />
          </svg>
        </div>
      </div>

      {/* Footer Metadata */}
      <div className="relative z-10 text-center border-t border-amber-900/20 pt-3">
        <p className="text-xs font-medium text-amber-950">
          Acharya Buddharakkhita
        </p>
        <span className="text-[10px] text-amber-900/70 block mt-0.5 font-mono">
          Complete Audiobook • 3h 45m
        </span>
      </div>
    </div>
  );
};
