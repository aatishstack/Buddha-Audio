"use client";

import * as React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { PlayButton } from "@/components/ui/PlayButton";
import { useRecentTeachings } from "@/features/teachings/hooks/useTeachings";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useAudioStore } from "@/stores/useAudioStore";
import { DEFAULT_DEMO_TRACK } from "@/features/player/data/demo-audio";

export const RecentTeachingsSection: React.FC = () => {
  const { teachings } = useRecentTeachings();
  const { dictionary } = useLanguageStore();
  const t = dictionary.home.recentTeachings;

  const currentTrack = useAudioStore((s) => s.currentTrack);
  const playbackState = useAudioStore((s) => s.playbackState);
  const playTrack = useAudioStore((s) => s.playTrack);
  const togglePlayPause = useAudioStore((s) => s.togglePlayPause);

  return (
    <section className="space-y-4">
      <SectionHeader
        title={t.title}
        subtitle={t.subtitle}
        viewAllHref="/articles"
      />

      <div className="bg-parchment-subtle border border-border-subtle rounded-2xl divide-y divide-border-subtle">
        {teachings.map((item) => {
          const isCurrent = currentTrack?.id === item.id;
          const isPlaying = isCurrent && playbackState === "playing";

          const handlePlayToggle = (e: React.MouseEvent) => {
            e.stopPropagation();
            if (isCurrent) {
              togglePlayPause();
            } else {
              playTrack({
                ...DEFAULT_DEMO_TRACK,
                id: item.id,
                title: item.title,
                artist: item.teacherName,
                categoryName: item.categoryName,
              });
            }
          };

          return (
            <div
              key={item.id}
              className="p-3.5 sm:p-4 flex items-center justify-between gap-4 hover:bg-amber-100/30 transition-colors group select-none cursor-pointer"
              onClick={handlePlayToggle}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <PlayButton
                  size="sm"
                  isPlaying={isPlaying}
                  ariaLabel={`Play ${item.title}`}
                  onClick={handlePlayToggle}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <Badge variant="saffron" size="sm">
                      {item.categoryName}
                    </Badge>
                    {item.historicalPeriod && (
                      <span className="text-[11px] text-stone-500 font-mono hidden sm:inline">
                        {item.historicalPeriod}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-serif font-semibold text-charcoal group-hover:text-saffron transition-colors truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-charcoal-muted truncate">
                    {item.teacherName}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-xs font-mono text-charcoal-muted">
                  {item.durationFormatted}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
