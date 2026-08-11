"use client";

import * as React from "react";
import Link from "next/link";
import { Search, User, Compass } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

export interface TopBarProps {
  title?: string;
  showSearch?: boolean;
  onSearchClick?: () => void;
  onProfileClick?: () => void;
  className?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  title = "Buddha Audio",
  showSearch = true,
  onSearchClick,
  onProfileClick,
  className = "",
}) => {
  return (
    <header
      className={`sticky top-0 z-30 w-full bg-parchment/90 backdrop-blur-md border-b border-border-subtle transition-colors ${className}`}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-2 group select-none">
          <div className="w-8 h-8 rounded-full bg-saffron text-white flex items-center justify-center shadow-xs">
            <Compass size={18} className="animate-spin-slow" />
          </div>
          <span className="font-serif font-semibold text-base sm:text-lg text-charcoal tracking-tight group-hover:text-saffron transition-colors">
            {title}
          </span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {showSearch && (
            <Link href="/search">
              <IconButton
                aria-label="Search audiobooks and suttas"
                variant="ghost"
                size="md"
                onClick={onSearchClick}
              >
                <Search size={20} />
              </IconButton>
            </Link>
          )}

          <Link href="/profile">
            <IconButton
              aria-label="User Profile"
              variant="ghost"
              size="md"
              onClick={onProfileClick}
            >
              <User size={20} />
            </IconButton>
          </Link>
        </div>
      </div>
    </header>
  );
};
