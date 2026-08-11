"use client";

import * as React from "react";
import { Quote as QuoteIcon } from "lucide-react";
import { useQuoteOfTheDay } from "@/features/quotes/hooks/useQuotes";

export const QuoteOfTheDaySection: React.FC = () => {
  const { quote } = useQuoteOfTheDay();

  if (!quote) return null;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-100/70 via-parchment-subtle to-amber-200/40 p-6 sm:p-10 border border-amber-200/60 shadow-xs text-center">
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-saffron/10 text-saffron mb-1">
          <QuoteIcon size={20} />
        </div>

        <blockquote className="text-lg sm:text-xl md:text-2xl font-serif italic text-charcoal leading-relaxed">
          &ldquo;{quote.text}&rdquo;
        </blockquote>

        <div className="pt-2">
          <p className="text-sm font-semibold text-charcoal">{quote.author}</p>
          <p className="text-xs text-charcoal-muted font-mono mt-0.5">
            {quote.sourceTitle}
            {quote.verseNumber ? ` • ${quote.verseNumber}` : ""}
          </p>
        </div>
      </div>
    </section>
  );
};
