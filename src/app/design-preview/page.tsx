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
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CoverImage } from "@/features/books/components/CoverImage";
import { BookCard } from "@/features/books/components/BookCard";
import { HorizontalBookCard } from "@/features/books/components/HorizontalBookCard";
import { Headphones, BookOpen, Library, Bookmark } from "lucide-react";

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
    <AppShell title="Buddha Audio">
      <div className="space-y-12">
        {/* 1. Refined Editorial Hero Section */}
        <section className="relative overflow-hidden rounded-2xl bg-parchment-subtle p-6 sm:p-10 border border-border-subtle shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-semibold text-saffron uppercase tracking-widest block">
                Listen • Learn • Practice
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-charcoal tracking-tight leading-tight">
                Timeless teachings.
                <br />A quieter mind.
              </h1>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed max-w-lg">
                Explore an open-source sanctuary of Buddhist audiobooks,
                canonical Sutta recitations, and guided meditation teachings for
                everyday life.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button variant="primary" leftIcon={<Headphones size={18} />}>
                  Explore the Library
                </Button>
                <Button variant="secondary" leftIcon={<BookOpen size={18} />}>
                  Start Listening
                </Button>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
              <div className="relative">
                <CoverImage
                  alt="The Dhammapada Featured Edition"
                  title="The Dhammapada: Way of Truth"
                  size="xl"
                  priority
                  className="shadow-md"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Editorial Typography Showcase */}
        <section className="space-y-4">
          <SectionHeader
            title="1. Editorial Typography System"
            subtitle="Cormorant Garamond (Serif Headings) & Inter (UI & Body Text)"
          />

          <Card className="space-y-5">
            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Display Heading (Cormorant Garamond 36px)
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-charcoal">
                Dhammapada: The Way of Truth
              </h1>
            </div>

            <Divider />

            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Page Heading (Cormorant Garamond 24px)
              </span>
              <h2 className="text-2xl font-serif font-medium text-charcoal">
                Chapter 1 — The Twin Verses (Yamakavagga)
              </h2>
            </div>

            <Divider />

            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Body Text (Inter 15px)
              </span>
              <p className="text-sm sm:text-base text-charcoal leading-relaxed max-w-2xl font-sans">
                Mind precedes all mental states. Mind is their chief; they are
                all mind-made. If with a pure mind a person speaks or acts,
                happiness follows him like his never-departing shadow.
              </p>
            </div>

            <div>
              <span className="text-xs text-charcoal-muted font-mono uppercase tracking-wider block mb-1">
                Metadata & Caption (Inter 12px)
              </span>
              <p className="text-xs text-charcoal-muted font-sans">
                Translated by Acharya Buddharakkhita • Duration: 45 mins •
                Public Domain
              </p>
            </div>
          </Card>
        </section>

        {/* 3. Color Tokens Palette */}
        <section className="space-y-4">
          <SectionHeader
            title="2. Color Tokens Palette"
            subtitle="70-80% Warm Parchment, 15-25% Charcoal, 5-10% Saffron Accent"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#FDFBF7] border border-stone-300/40" />
              <p className="text-xs font-semibold text-charcoal">Parchment</p>
              <p className="text-[11px] text-charcoal-muted font-mono">
                #FDFBF7
              </p>
            </div>

            <div className="p-4 rounded-xl bg-parchment-subtle border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#F8F4EC] border border-stone-300/40" />
              <p className="text-xs font-semibold text-charcoal">
                Parchment Subtle
              </p>
              <p className="text-[11px] text-charcoal-muted font-mono">
                #F8F4EC
              </p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#1C1917]" />
              <p className="text-xs font-semibold text-charcoal">
                Deep Charcoal
              </p>
              <p className="text-[11px] text-charcoal-muted font-mono">
                #1C1917
              </p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#57534E]" />
              <p className="text-xs font-semibold text-charcoal">
                Muted Charcoal
              </p>
              <p className="text-[11px] text-charcoal-muted font-mono">
                #57534E
              </p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#D97706]" />
              <p className="text-xs font-semibold text-charcoal">
                Saffron Gold
              </p>
              <p className="text-[11px] text-charcoal-muted font-mono">
                #D97706
              </p>
            </div>

            <div className="p-4 rounded-xl bg-parchment border border-border-subtle shadow-xs space-y-1">
              <div className="w-full h-10 rounded-lg bg-[#FEF3C7] border border-amber-300/60" />
              <p className="text-xs font-semibold text-charcoal">
                Soft Saffron
              </p>
              <p className="text-[11px] text-charcoal-muted font-mono">
                #FEF3C7
              </p>
            </div>
          </div>
        </section>

        {/* 4. Book Catalog & Section Header Showcase */}
        <section className="space-y-4">
          <SectionHeader
            title="Featured Audiobooks & Suttas"
            subtitle="Timeless teachings worth returning to"
            viewAllHref="/books"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            <BookCard
              id="demo-card-1"
              title="The Dhammapada: Verses & Stories"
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
            <BookCard
              id="demo-card-4"
              title="The Life of the Buddha"
              authorName="Bhikkhu Ñāṇamoli"
              categoryName="History"
              durationFormatted="8h 15m"
            />
            <BookCard
              id="demo-card-5"
              title="Food for the Heart: Dhamma Talks"
              authorName="Ajahn Chah"
              categoryName="Teachings"
              durationFormatted="6h 40m"
            />
          </div>
        </section>

        {/* 5. Continue Listening List Showcase */}
        <section className="space-y-4">
          <SectionHeader
            title="Continue Listening"
            subtitle="Pick up right where you left off"
            viewAllHref="/library"
          />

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
              progressPercentage={25}
            />
          </div>
        </section>

        {/* 6. Buttons & Interactive Triggers */}
        <section className="space-y-4">
          <SectionHeader title="3. Buttons & Action Triggers" />

          <Card className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="danger">Danger Button</Button>
            </div>

            <Divider />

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
                <Library size={19} />
              </IconButton>
              <IconButton aria-label="Bookmarks" variant="outline">
                <Bookmark size={19} />
              </IconButton>
            </div>
          </Card>
        </section>

        {/* 7. Category Badges */}
        <section className="space-y-4">
          <SectionHeader title="4. Category Badges" />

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

        {/* 8. Progress Bar Component */}
        <section className="space-y-4">
          <SectionHeader title="5. Progress Bar States" />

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

        {/* 9. Skeleton Loaders & Empty State */}
        <section className="space-y-4">
          <SectionHeader title="6. Loading Skeletons & Empty State" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

            <EmptyState
              icon={<Library size={24} />}
              title="Your Personal Library is Empty"
              description="Start listening to Suttas, audiobooks, or guided meditations to build your spiritual collection."
              action={<Button variant="primary">Browse Catalog</Button>}
            />
          </div>
        </section>

        {/* 10. Avatars & Authors */}
        <section className="space-y-4">
          <SectionHeader title="7. Authors & Narrators" />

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
