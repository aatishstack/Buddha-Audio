"use client";

import * as React from "react";
import Link from "next/link";
import { Search, User } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { DesktopNavigation } from "./DesktopNavigation";
import { IconButton } from "@/components/ui/IconButton";

export interface TopBarProps {
  title?: string;
  showSearch?: boolean;
  className?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  title,
  showSearch = true,
  className = "",
}) => {
  return (
    <header
      className={`sticky top-0 z-30 w-full bg-parchment/95 backdrop-blur-md border-b border-border-subtle transition-colors ${className}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Left: Brand Logo */}
        <Logo title={title} size="md" />

        {/* Center: Desktop Editorial Nav */}
        <DesktopNavigation />

        {/* Right: Search & Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {showSearch && (
            <Link href="/search">
              <IconButton
                aria-label="Search audiobooks and suttas"
                variant="ghost"
                size="md"
              >
                <Search size={19} />
              </IconButton>
            </Link>
          )}

          <Link href="/profile">
            <IconButton aria-label="User Profile" variant="ghost" size="md">
              <User size={19} />
            </IconButton>
          </Link>
        </div>
      </div>
    </header>
  );
};
