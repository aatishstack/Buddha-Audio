"use client";

import * as React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookCard } from "@/features/books/components/BookCard";
import { useFeaturedBooks } from "@/features/books/hooks/useBooks";
import { useLanguageStore } from "@/stores/useLanguageStore";

export const FeaturedBooksSection: React.FC = () => {
  const { books } = useFeaturedBooks();
  const { dictionary } = useLanguageStore();
  const t = dictionary.home.featuredAudiobooks;

  return (
    <section className="space-y-4">
      <SectionHeader
        title={t.title}
        subtitle={t.subtitle}
        viewAllHref="/books"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            id={book.id}
            title={book.title}
            authorName={book.authorName}
            categoryName={book.categoryName}
            durationFormatted={book.durationFormatted}
          />
        ))}
      </div>
    </section>
  );
};
