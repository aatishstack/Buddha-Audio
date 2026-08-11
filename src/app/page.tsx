import { AppShell } from "@/components/layout/AppShell";
import { BookCard } from "@/features/books/components/BookCard";
import { HorizontalBookCard } from "@/features/books/components/HorizontalBookCard";
import { Badge } from "@/components/ui/Badge";
import { BookOpen, Headphones } from "lucide-react";

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-8">
        {/* Placeholder Hero Banner for App Shell Verification */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-100/70 via-parchment-subtle to-amber-200/40 p-6 sm:p-8 border border-amber-200/60 shadow-xs">
          <div className="max-w-lg space-y-3">
            <Badge variant="saffron">Spiritual Sanctuary</Badge>
            <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-charcoal tracking-tight">
              Buddha Audio Platform
            </h1>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Experience serene Dhamma teachings, canonical Sutta recitations,
              and guided meditations across all your devices.
            </p>
          </div>
        </section>

        {/* Component Showcase Section (Verification Shell) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-medium text-charcoal flex items-center gap-2">
              <Headphones className="w-5 h-5 text-saffron" />
              <span>Design System Preview</span>
            </h2>
            <span className="text-xs text-charcoal-muted font-mono">
              Step 3 Verification
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <BookCard
              id="demo-1"
              title="The Dhammapada: Path of Wisdom"
              authorName="Acharya Buddharakkhita"
              categoryName="Dhammapada"
              durationFormatted="3h 45m"
            />
            <BookCard
              id="demo-2"
              title="Mindfulness in Plain English"
              authorName="Bhante Henepola Gunaratana"
              categoryName="Meditation"
              durationFormatted="5h 12m"
            />
          </div>
        </section>

        {/* Horizontal Component Showcase */}
        <section className="space-y-3">
          <h3 className="text-lg font-serif font-medium text-charcoal flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-saffron" />
            <span>Continue Listening Component</span>
          </h3>

          <HorizontalBookCard
            id="demo-3"
            title="The Long Discourses of the Buddha (Dīgha Nikāya)"
            authorName="Bhikkhu Bodhi"
            categoryName="Suttas"
            durationFormatted="12h 30m"
            progressPercentage={45}
          />
        </section>
      </div>
    </AppShell>
  );
}
