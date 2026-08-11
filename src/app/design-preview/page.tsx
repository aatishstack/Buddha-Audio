"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Divider } from "@/components/ui/Divider";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { PlayButton } from "@/components/ui/PlayButton";
import { BookmarkButton } from "@/components/ui/BookmarkButton";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { BookCard } from "@/features/books/components/BookCard";
import { HorizontalBookCard } from "@/features/books/components/HorizontalBookCard";
import {
  Compass,
  Headphones,
  BookOpen,
  Library,
  Bookmark,
  Sparkles,
  Palette,
  Type,
  LayoutGrid,
} from "lucide-react";

export default function DesignPreviewPage() {
  const [isPlayingDemo, setIsPlayingDemo] = React.useState(false);
  const [isBookmarkedDemo, setIsBookmarkedDemo] = React.useState(true);
  const [isDownloadedDemo, setIsDownloadedDemo] = React.useState(false);
  const [isDownloadingDemo, setIsDownloadingDemo] = React.useState(false);

  const handleDownloadDemo = () => {
    setIsDownloadingDemo(true);
    setTimeout(() => {
      setIsDownloadingDemo(false);
      setIsDownloadedDemo(true);
    }, 1500);
  };

  return (
    <AppShell title="Design Preview">
      <div className="space-y-12">
        {/* Banner Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-100/80 via-parchment-subtle to-amber-200/50 p-6 sm:p-10 border border-amber-200/60 shadow-xs">
          <div className="max-w-xl space-y-3">
            <Badge variant="saffron" size="md">
              Step 3 Design System & Shell
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal tracking-tight">
              Buddha Audio Visual Preview
            </h1>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Serene, warm parchment surfaces (`#FDFBF7`), deep charcoal
              typography (`#1C1917`), and saffron spiritual accents (`#D97706`)
              built mobile-first.
            </p>
          </div>
        </section>

        {/* 1. Typography & Hierarchy */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <Type className="w-5 h-5 text-saffron" />
            <h2 className="text-xl font-serif font-medium text-charcoal">
              1. Typography & Hierarchy
            </h2>
          </div>

          <Card className="space-y-4">
            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Display Heading (Serif)
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal">
                Dhammapada: The Way of Truth
              </h1>
            </div>

            <Divider />

            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Page Heading (Serif)
              </span>
              <h2 className="text-2xl font-serif font-medium text-charcoal">
                Chapter 1 — The Twin Verses (Yamakavagga)
              </h2>
            </div>

            <Divider />

            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Section Heading (Serif)
              </span>
              <h3 className="text-lg font-serif font-medium text-charcoal">
                Featured Dhamma Teachings & Suttas
              </h3>
            </div>

            <Divider />

            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Body Text (Sans-Serif)
              </span>
              <p className="text-sm sm:text-base text-charcoal leading-relaxed max-w-2xl">
                Mind precedes all mental states. Mind is their chief; they are
                all mind-made. If with a pure mind a person speaks or acts,
                happiness follows him like his never-departing shadow.
              </p>
            </div>

            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Muted Caption & Metadata Text
              </span>
              <p className="text-xs text-charcoal-muted">
                Translated by Acharya Buddharakkhita • Duration: 45 mins •
                Public Domain
              </p>
            </div>
          </Card>
        </section>

        {/* 2. Color Palette Swatches */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <Palette className="w-5 h-5 text-saffron" />
            <h2 className="text-xl font-serif font-medium text-charcoal">
              2. Color Tokens Palette
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#FDFBF7] border border-stone-300/40" />
              <p className="text-xs font-semibold text-charcoal">Parchment</p>
              <p className="text-[11px] text-stone-500 font-mono">#FDFBF7</p>
            </div>

            <div className="p-4 rounded-xl bg-parchment-subtle border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#F8F4EC] border border-stone-300/40" />
              <p className="text-xs font-semibold text-charcoal">
                Parchment Subtle
              </p>
              <p className="text-[11px] text-stone-500 font-mono">#F8F4EC</p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#1C1917]" />
              <p className="text-xs font-semibold text-charcoal">
                Deep Charcoal
              </p>
              <p className="text-[11px] text-stone-500 font-mono">#1C1917</p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#44403C]" />
              <p className="text-xs font-semibold text-charcoal">
                Muted Charcoal
              </p>
              <p className="text-[11px] text-stone-500 font-mono">#44403C</p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#D97706]" />
              <p className="text-xs font-semibold text-charcoal">
                Saffron Gold
              </p>
              <p className="text-[11px] text-stone-500 font-mono">#D97706</p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#FEF3C7] border border-amber-300/60" />
              <p className="text-xs font-semibold text-charcoal">
                Saffron Light
              </p>
              <p className="text-[11px] text-stone-500 font-mono">#FEF3C7</p>
            </div>
          </div>
        </section>

        {/* 3. Button Component Variants */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <Sparkles className="w-5 h-5 text-saffron" />
            <h2 className="text-xl font-serif font-medium text-charcoal">
              3. Buttons
            </h2>
          </div>

          <Card className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="danger">Danger Button</Button>
            </div>

            <Divider />

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" isLoading>
                Loading State
              </Button>
              <Button variant="primary" disabled>
                Disabled State
              </Button>
              <Button variant="secondary" leftIcon={<Headphones size={18} />}>
                With Left Icon
              </Button>
              <Button variant="outline" rightIcon={<BookOpen size={18} />}>
                With Right Icon
              </Button>
            </div>
          </Card>
        </section>

        {/* 4. Icon Buttons & Action Controls */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <Compass className="w-5 h-5 text-saffron" />
            <h2 className="text-xl font-serif font-medium text-charcoal">
              4. Icon Buttons & Audio Triggers
            </h2>
          </div>

          <Card className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <PlayButton
                isPlaying={isPlayingDemo}
                onClick={() => setIsPlayingDemo(!isPlayingDemo)}
                size="md"
              />
              <PlayButton
                isPlaying={isPlayingDemo}
                onClick={() => setIsPlayingDemo(!isPlayingDemo)}
                size="lg"
              />
              <BookmarkButton
                isBookmarked={isBookmarkedDemo}
                onToggle={() => setIsBookmarkedDemo(!isBookmarkedDemo)}
              />
              <DownloadButton
                isDownloaded={isDownloadedDemo}
                isDownloading={isDownloadingDemo}
                onDownload={handleDownloadDemo}
              />
              <IconButton aria-label="Library" variant="secondary">
                <Library size={20} />
              </IconButton>
              <IconButton aria-label="Bookmarks" variant="outline">
                <Bookmark size={20} />
              </IconButton>
            </div>
          </Card>
        </section>

        {/* 5. Category Badges */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <Badge variant="saffron">5. Category Badges</Badge>
          </div>

          <Card className="flex flex-wrap gap-2.5">
            <Badge variant="saffron">Teachings</Badge>
            <Badge variant="saffron">Suttas</Badge>
            <Badge variant="saffron">Meditation</Badge>
            <Badge variant="saffron">Stories & Jataka</Badge>
            <Badge variant="saffron">Dhammapada</Badge>
            <Badge variant="neutral">History</Badge>
            <Badge variant="outline">Philosophy</Badge>
          </Card>
        </section>

        {/* 6. Cards & Book Covers Showcase */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <LayoutGrid className="w-5 h-5 text-saffron" />
            <h2 className="text-xl font-serif font-medium text-charcoal">
              6. Cards & Cover Components
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card variant="default">
              <h4 className="font-serif font-medium text-charcoal mb-1">
                Standard Card
              </h4>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Clean warm parchment container with subtle border.
              </p>
            </Card>

            <Card variant="flat">
              <h4 className="font-serif font-medium text-charcoal mb-1">
                Flat Card
              </h4>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Flat surface container with zero border.
              </p>
            </Card>

            <Card variant="interactive">
              <h4 className="font-serif font-medium text-charcoal mb-1">
                Interactive Card
              </h4>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Hover elevation and interactive scale response.
              </p>
            </Card>
          </div>

          {/* Book Cards */}
          <div className="pt-4 space-y-4">
            <h3 className="text-base font-serif font-medium text-charcoal">
              Vertical Book Cards
            </h3>
            <div className="flex flex-wrap gap-4">
              <BookCard
                id="demo-card-1"
                title="The Dhammapada: Verses and Stories"
                authorName="Acharya Buddharakkhita"
                categoryName="Dhammapada"
                durationFormatted="3h 45m"
              />
              <BookCard
                id="demo-card-2"
                title="Mindfulness in Plain English"
                authorName="Bhante Henepola Gunaratana"
                categoryName="Meditation"
                durationFormatted="5h 12m"
              />
              <BookCard
                id="demo-card-3"
                title="The Middle Length Discourses (Majjhima Nikāya)"
                authorName="Bhikkhu Bodhi"
                categoryName="Suttas"
                durationFormatted="18h 30m"
              />
            </div>

            <h3 className="text-base font-serif font-medium text-charcoal pt-4">
              Horizontal Book Cards (List View)
            </h3>
            <div className="space-y-3">
              <HorizontalBookCard
                id="demo-h-1"
                title="The Great Discourse on Causation (Mahānidāna Sutta)"
                authorName="Transl. Bhikkhu Bodhi"
                narratorName="Bhikkhu Anālayo"
                categoryName="Suttas"
                durationFormatted="1h 15m"
                progressPercentage={65}
              />
              <HorizontalBookCard
                id="demo-h-2"
                title="Guided Anapanasati Meditation (Mindfulness of Breathing)"
                authorName="Ajahn Chah"
                categoryName="Meditation"
                durationFormatted="45m"
                progressPercentage={20}
              />
            </div>
          </div>
        </section>

        {/* 7. Progress Bar Component */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <h2 className="text-xl font-serif font-medium text-charcoal">
              7. Progress Bar States
            </h2>
          </div>

          <Card className="space-y-4">
            <div>
              <span className="text-xs text-charcoal-muted font-mono mb-1 block">
                0% Complete
              </span>
              <ProgressBar progressPercentage={0} />
            </div>
            <div>
              <span className="text-xs text-charcoal-muted font-mono mb-1 block">
                25% Complete
              </span>
              <ProgressBar progressPercentage={25} />
            </div>
            <div>
              <span className="text-xs text-charcoal-muted font-mono mb-1 block">
                50% Complete
              </span>
              <ProgressBar progressPercentage={50} />
            </div>
            <div>
              <span className="text-xs text-charcoal-muted font-mono mb-1 block">
                75% Complete
              </span>
              <ProgressBar progressPercentage={75} />
            </div>
            <div>
              <span className="text-xs text-charcoal-muted font-mono mb-1 block">
                100% Complete
              </span>
              <ProgressBar progressPercentage={100} />
            </div>
          </Card>
        </section>

        {/* 8. Skeleton Loaders */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <h2 className="text-xl font-serif font-medium text-charcoal">
              8. Skeleton Placeholders
            </h2>
          </div>

          <Card className="space-y-3">
            <Skeleton variant="text" className="w-1/3 h-5" />
            <Skeleton variant="text" className="w-2/3 h-4" />
            <Skeleton variant="text" className="w-1/2 h-4" />
            <div className="flex gap-4 pt-2">
              <Skeleton variant="rectangular" className="w-24 h-32" />
              <div className="space-y-2 flex-1">
                <Skeleton variant="text" className="w-3/4 h-5" />
                <Skeleton variant="text" className="w-1/2 h-4" />
                <Skeleton variant="text" className="w-1/4 h-4" />
              </div>
            </div>
          </Card>
        </section>

        {/* 9. Empty State Demo */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <h2 className="text-xl font-serif font-medium text-charcoal">
              9. Empty State Demo
            </h2>
          </div>

          <EmptyState
            icon={<Library size={24} />}
            title="Your Personal Library is Empty"
            description="Start listening to Suttas, audiobooks, or guided meditations to build your spiritual collection."
            action={<Button variant="primary">Browse Catalog</Button>}
          />
        </section>

        {/* 10. Avatar & User Components */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-2">
            <h2 className="text-xl font-serif font-medium text-charcoal">
              10. Avatars & Authors
            </h2>
          </div>

          <Card className="flex items-center gap-4">
            <Avatar name="Ajahn Chah" size="lg" alt="Ajahn Chah" />
            <Avatar name="Bhikkhu Bodhi" size="lg" alt="Bhikkhu Bodhi" />
            <Avatar name="Pallavi Bhagat" size="lg" alt="Pallavi Bhagat" />
            <Avatar name="Aatish" size="lg" alt="Aatish" />
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
