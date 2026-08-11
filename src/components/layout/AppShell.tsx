"use client";

import * as React from "react";
import { TopBar } from "./TopBar";
import { BottomNavigation } from "./BottomNavigation";
import { DesktopNavigation } from "./DesktopNavigation";
import { MiniPlayer } from "@/features/player/components/MiniPlayer";

export interface AppShellProps {
  children: React.ReactNode;
  title?: string;
  showMiniPlayer?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  title = "Buddha Audio",
  showMiniPlayer = true,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-parchment text-charcoal font-sans antialiased selection:bg-saffron-light selection:text-saffron-dark">
      {/* Top Header */}
      <header className="sticky top-0 z-30 w-full bg-parchment/90 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <TopBar title={title} className="border-b-0" />
          <DesktopNavigation />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6 sm:py-8 pb-28 sm:pb-24">
        {children}
      </main>

      {/* Mini Player Slot */}
      {showMiniPlayer && <MiniPlayer />}

      {/* Mobile Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};
