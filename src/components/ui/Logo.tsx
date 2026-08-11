import * as React from "react";
import Link from "next/link";

export interface LogoProps {
  title?: string;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  title = "Buddha Audio",
  size = "md",
  showWordmark = true,
  className = "",
}) => {
  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group select-none ${className}`}
      aria-label="Buddha Audio Home"
    >
      {/* Subtle Geometric Wheel/Lotus Mark */}
      <div
        className={`relative inline-flex items-center justify-center rounded-full bg-saffron text-white shadow-xs shrink-0 ${iconSizes[size]}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M3 12h18" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </div>

      {showWordmark && (
        <span
          className={`font-serif font-semibold text-charcoal tracking-tight group-hover:text-saffron transition-colors ${textSizes[size]}`}
        >
          {title}
        </span>
      )}
    </Link>
  );
};
