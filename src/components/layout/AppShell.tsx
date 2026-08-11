"use client";

import * as React from "react";
import { TopBar } from "./TopBar";
import { BottomNavigation } from "./BottomNavigation";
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
      {/* Unified Top Header with Logo, Navigation, Search & Profile */}
      <TopBar title={title} />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-28 md:pb-12">
        {children}
      </main>

      {/* Mini Player Slot */}
      {showMiniPlayer && <MiniPlayer />}

      {/* Mobile Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};
