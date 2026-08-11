import * as React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookCard } from "@/features/books/components/BookCard";
import { DEMO_BOOKS } from "@/features/books/data/demo-books";

export const FeaturedBooksSection: React.FC = () => {
  return (
    <section className="space-y-4">
      <SectionHeader
        title="Featured Audiobooks"
        subtitle="Timeless teachings worth returning to"
        viewAllHref="/books"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {DEMO_BOOKS.map((book) => (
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
