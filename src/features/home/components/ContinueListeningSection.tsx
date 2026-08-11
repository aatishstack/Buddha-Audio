import * as React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HorizontalBookCard } from "@/features/books/components/HorizontalBookCard";
import { DEMO_CONTINUE_LISTENING } from "@/features/books/data/demo-books";

export const ContinueListeningSection: React.FC = () => {
  return (
    <section className="space-y-4">
      <SectionHeader
        title="Continue Listening"
        subtitle="Pick up where you left off"
        viewAllHref="/library"
      />

      <div className="space-y-3">
        {DEMO_CONTINUE_LISTENING.map((item) => (
          <HorizontalBookCard
            key={item.id}
            id={item.id}
            title={item.bookTitle}
            authorName={item.authorName}
            narratorName={item.chapterTitle}
            categoryName="Audiobook"
            durationFormatted={item.durationFormatted}
            progressPercentage={item.progressPercentage}
          />
        ))}
      </div>
    </section>
  );
};
