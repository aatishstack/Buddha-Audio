import * as React from "react";

export interface ProgressBarProps {
  progressPercentage: number;
  height?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progressPercentage,
  height = "md",
  className = "",
  ariaLabel = "Listening progress",
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progressPercentage));

  const heightStyles = {
    sm: "h-1",
    md: "h-1.5",
    lg: "h-2.5",
  };

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={clampedProgress}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full bg-stone-200/70 rounded-full overflow-hidden ${heightStyles[height]} ${className}`}
    >
      <div
        className="bg-saffron h-full transition-all duration-300 ease-out rounded-full"
        style={{ width: `${clampedProgress}%` }}
      />
    </div>
  );
};
