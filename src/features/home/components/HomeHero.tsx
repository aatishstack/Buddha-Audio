"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Headphones, BookOpen } from "lucide-react";
import { FeaturedArtwork } from "@/features/books/components/FeaturedArtwork";
import { useLanguageStore } from "@/stores/useLanguageStore";

export const HomeHero: React.FC = () => {
  const { dictionary } = useLanguageStore();
  const t = dictionary.home.hero;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-parchment-subtle p-6 sm:p-10 border border-border-subtle shadow-xs">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left Column: Eyebrow, Heading, Description, CTAs */}
        <div className="md:col-span-7 space-y-4">
          <span className="text-xs font-semibold text-saffron uppercase tracking-widest block">
            {t.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-charcoal tracking-tight leading-tight">
            {t.titleLine1}
            <br />
            {t.titleLine2}
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed max-w-lg">
            {t.description}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/library">
              <Button variant="primary" leftIcon={<Headphones size={18} />}>
                {t.exploreLibrary}
              </Button>
            </Link>
            <Link href="/books">
              <Button variant="secondary" leftIcon={<BookOpen size={18} />}>
                {t.startListening}
              </Button>
            </Link>
          </div>
        </div>

        {/* Right Column: Featured Buddhist Book Cover Artwork */}
        <div className="md:col-span-5 flex justify-center">
          <FeaturedArtwork />
        </div>
      </div>
    </section>
  );
};
