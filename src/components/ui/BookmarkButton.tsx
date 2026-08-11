import * as React from "react";
import { Bookmark } from "lucide-react";
import { IconButton } from "./IconButton";

export interface BookmarkButtonProps {
  isBookmarked?: boolean;
  onToggle?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  isBookmarked = false,
  onToggle,
  className = "",
  size = "md",
}) => {
  return (
    <IconButton
      aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
      variant={isBookmarked ? "primary" : "ghost"}
      size={size}
      onClick={onToggle}
      className={className}
    >
      <Bookmark
        size={20}
        className={
          isBookmarked ? "fill-current text-white" : "text-charcoal-muted"
        }
      />
    </IconButton>
  );
};
