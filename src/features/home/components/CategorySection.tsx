import * as React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { DEMO_CATEGORIES } from "@/features/categories/data/demo-categories";
import {
  BookOpen,
  Scroll,
  HeartHandshake,
  Sparkles,
  Compass,
  Sun,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen,
  Scroll,
  HeartHandshake,
  Sparkles,
  Compass,
  Sun,
};

export const CategorySection: React.FC = () => {
  return (
    <section className="space-y-4">
      <SectionHeader
        title="Explore by Category"
        subtitle="Browse Dhamma teachings, canonical suttas, and practice guides"
        viewAllHref="/categories"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {DEMO_CATEGORIES.map((cat) => {
          const IconComponent = ICON_MAP[cat.iconName] || BookOpen;

          return (
            <Link key={cat.id} href={`/categories/${cat.slug}`}>
              <Card
                variant="interactive"
                className="p-4 flex flex-col items-center text-center space-y-2 group h-full justify-center"
              >
                <div className="w-10 h-10 rounded-full bg-saffron-light/60 text-saffron flex items-center justify-center transition-colors group-hover:bg-saffron group-hover:text-white">
                  <IconComponent size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-serif font-semibold text-charcoal group-hover:text-saffron transition-colors leading-tight">
                    {cat.name}
                  </h4>
                  <span className="text-[11px] text-charcoal-muted font-mono mt-0.5 block">
                    {cat.itemCount} items
                  </span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
