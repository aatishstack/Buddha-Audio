"use client";

import * as React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PlayButton } from "@/components/ui/PlayButton";
import { useGuidedMeditations } from "@/features/meditation/hooks/useMeditation";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useAudioStore } from "@/stores/useAudioStore";
import { DEFAULT_DEMO_TRACK } from "@/features/player/data/demo-audio";
import { Sparkles } from "lucide-react";

export const MeditationSection: React.FC = () => {
  const { meditations } = useGuidedMeditations();
  const { dictionary } = useLanguageStore();
  const t = dictionary.home.guidedMeditation;

  const currentTrack = useAudioStore((s) => s.currentTrack);
  const playbackState = useAudioStore((s) => s.playbackState);
  const playTrack = useAudioStore((s) => s.playTrack);
  const togglePlayPause = useAudioStore((s) => s.togglePlayPause);

  return (
    <section className="space-y-4">
      <SectionHeader
        title={t.title}
        subtitle={t.subtitle}
        viewAllHref="/categories/meditation"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {meditations.map((item) => {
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
                artist: item.guideName,
                categoryName: "Guided Meditation",
              });
            }
          };

          return (
            <Card
              key={item.id}
              variant="interactive"
              className="p-5 flex flex-col justify-between space-y-4 group bg-gradient-to-b from-parchment-subtle to-amber-50/30 border border-border-subtle cursor-pointer"
              onClick={handlePlayToggle}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="saffron" size="sm">
                    {item.level}
                  </Badge>
                  <span className="text-xs font-mono text-charcoal-muted">
                    {item.durationFormatted}
                  </span>
                </div>

                <h4 className="text-base font-serif font-semibold text-charcoal group-hover:text-saffron transition-colors leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-charcoal-muted">
                  Guide: {item.guideName}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border-subtle/60">
                <span className="text-[11px] font-medium text-amber-800/90 flex items-center gap-1">
                  <Sparkles size={13} />
                  Vipassana Practice
                </span>
                <PlayButton
                  size="sm"
                  isPlaying={isPlaying}
                  ariaLabel={`Start ${item.title}`}
                  onClick={handlePlayToggle}
                />
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};
