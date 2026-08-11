"use client";

import * as React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HorizontalBookCard } from "@/features/books/components/HorizontalBookCard";
import { useContinueListening } from "@/features/books/hooks/useBooks";
import { useLanguageStore } from "@/stores/useLanguageStore";

export const ContinueListeningSection: React.FC = () => {
  const { items } = useContinueListening();
  const { dictionary } = useLanguageStore();
  const t = dictionary.home.continueListening;

  if (!items || items.length === 0) return null;

  return (
    <section className="space-y-4">
      <SectionHeader
        title={t.title}
        subtitle={t.subtitle}
        viewAllHref="/library"
      />

      <div className="space-y-3">
        {items.map((item) => (
          <HorizontalBookCard
            key={item.id}
            id={item.id}
            title={item.bookTitle}
            authorName={item.authorName}
            narratorName={item.chapterTitle}
            categoryName={dictionary.common.audiobook}
            durationFormatted={item.durationFormatted}
            progressPercentage={item.progressPercentage}
          />
        ))}
      </div>
    </section>
  );
};
