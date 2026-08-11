import * as React from "react";
import { Download, CheckCircle2 } from "lucide-react";
import { IconButton } from "./IconButton";

export interface DownloadButtonProps {
  isDownloaded?: boolean;
  isDownloading?: boolean;
  allowDownload?: boolean;
  onDownload?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  isDownloaded = false,
  isDownloading = false,
  allowDownload = true,
  onDownload,
  className = "",
  size = "md",
}) => {
  if (!allowDownload) {
    return null;
  }

  if (isDownloaded) {
    return (
      <IconButton
        aria-label="Downloaded for offline listening"
        variant="ghost"
        size={size}
        className={`text-emerald-700 hover:text-emerald-800 ${className}`}
        disabled
      >
        <CheckCircle2 size={20} className="fill-emerald-100" />
      </IconButton>
    );
  }

  return (
    <IconButton
      aria-label="Download for offline listening"
      variant="ghost"
      size={size}
      isLoading={isDownloading}
      onClick={onDownload}
      className={className}
    >
      <Download size={20} className="text-charcoal-muted" />
    </IconButton>
  );
};
