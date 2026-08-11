import * as React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { PlayButton } from "@/components/ui/PlayButton";
import { DEMO_TEACHINGS } from "@/features/teachings/data/demo-teachings";

export const RecentTeachingsSection: React.FC = () => {
  return (
    <section className="space-y-4">
      <SectionHeader
        title="Recent Teachings & Discourses"
        subtitle="New Dhamma talks and audio recordings"
        viewAllHref="/articles"
      />

      <div className="bg-parchment-subtle border border-border-subtle rounded-2xl divide-y divide-border-subtle">
        {DEMO_TEACHINGS.map((item) => (
          <div
            key={item.id}
            className="p-3.5 sm:p-4 flex items-center justify-between gap-4 hover:bg-amber-100/30 transition-colors group select-none"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <PlayButton size="sm" ariaLabel={`Play ${item.title}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <Badge variant="saffron" size="sm">
                    {item.categoryName}
                  </Badge>
                  <span className="text-[11px] text-stone-500 font-mono hidden sm:inline">
                    {item.publishedDate}
                  </span>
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
        ))}
      </div>
    </section>
  );
};
