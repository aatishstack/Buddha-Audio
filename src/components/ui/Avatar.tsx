import * as React from "react";
import Image from "next/image";

export interface AvatarProps {
  src?: string | null;
  alt: string;
  name?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name,
  size = "md",
  className = "",
}) => {
  const [imageError, setImageError] = React.useState(false);

  const sizeDimensions = {
    sm: { px: 32, class: "w-8 h-8 text-xs" },
    md: { px: 40, class: "w-10 h-10 text-sm" },
    lg: { px: 48, class: "w-12 h-12 text-base" },
    xl: { px: 64, class: "w-16 h-16 text-lg" },
  };

  const getInitials = (text?: string) => {
    if (!text) return "•";
    const parts = text.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return text.slice(0, 2).toUpperCase();
  };

  const dim = sizeDimensions[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden bg-parchment-subtle border border-border-subtle shrink-0 font-medium text-charcoal-muted ${dim.class} ${className}`}
    >
      {src && !imageError ? (
        <Image
          src={src}
          alt={alt}
          width={dim.px}
          height={dim.px}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <span>{getInitials(name || alt)}</span>
      )}
    </div>
  );
};
