import * as React from "react";
import { Play, Pause } from "lucide-react";

export interface PlayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isPlaying?: boolean;
  size?: "sm" | "md" | "lg";
  ariaLabel?: string;
}

export const PlayButton: React.FC<PlayButtonProps> = ({
  isPlaying = false,
  size = "md",
  ariaLabel,
  className = "",
  type = "button",
  ...props
}) => {
  const sizeStyles = {
    sm: "w-9 h-9 min-w-[36px] min-h-[36px]",
    md: "w-11 h-11 min-w-[44px] min-h-[44px]",
    lg: "w-14 h-14 min-w-[56px] min-h-[56px]",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 26,
  };

  const computedLabel = ariaLabel || (isPlaying ? "Pause audio" : "Play audio");

  return (
    <button
      type={type}
      aria-label={computedLabel}
      className={`inline-flex items-center justify-center rounded-full bg-saffron text-white shadow-md hover:bg-amber-700 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 cursor-pointer ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {isPlaying ? (
        <Pause size={iconSizes[size]} className="fill-current" />
      ) : (
        <Play size={iconSizes[size]} className="fill-current translate-x-0.5" />
      )}
    </button>
  );
};
