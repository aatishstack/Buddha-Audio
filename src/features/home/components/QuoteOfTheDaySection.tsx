import * as React from "react";
import { Quote } from "lucide-react";

export const QuoteOfTheDaySection: React.FC = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-100/70 via-parchment-subtle to-amber-200/40 p-6 sm:p-10 border border-amber-200/60 shadow-xs text-center">
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-saffron/10 text-saffron mb-1">
          <Quote size={20} />
        </div>

        <blockquote className="text-lg sm:text-xl md:text-2xl font-serif italic text-charcoal leading-relaxed">
          &ldquo;Mind precedes all mental states. Mind is their chief; they are
          all mind-made. If with a pure mind a person speaks or acts, happiness
          follows him like his never-departing shadow.&rdquo;
        </blockquote>

        <div className="pt-2">
          <p className="text-sm font-semibold text-charcoal">The Dhammapada</p>
          <p className="text-xs text-charcoal-muted font-mono mt-0.5">
            Yamaka Vagga (The Twin Verses), Verse 1
          </p>
        </div>
      </div>
    </section>
  );
};
