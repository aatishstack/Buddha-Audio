import { AppShell } from "@/components/layout/AppShell";
import { HomeHero } from "@/features/home/components/HomeHero";
import { ContinueListeningSection } from "@/features/home/components/ContinueListeningSection";
import { FeaturedBooksSection } from "@/features/home/components/FeaturedBooksSection";
import { CategorySection } from "@/features/home/components/CategorySection";
import { RecentTeachingsSection } from "@/features/home/components/RecentTeachingsSection";
import { MeditationSection } from "@/features/home/components/MeditationSection";
import { QuoteOfTheDaySection } from "@/features/home/components/QuoteOfTheDaySection";
import { HomeFooter } from "@/features/home/components/HomeFooter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buddha Audio — Listen, Learn, Live with Awareness",
  description:
    "Explore an open-source sanctuary of Buddhist audiobooks, Dhamma teachings, canonical Sutta recitations, and guided meditations for mindful daily living.",
  openGraph: {
    title: "Buddha Audio — Listen, Learn, Live with Awareness",
    description:
      "Explore an open-source sanctuary of Buddhist audiobooks, Dhamma teachings, canonical Sutta recitations, and guided meditations.",
  },
};

export default function Home() {
  return (
    <AppShell showMiniPlayer>
      <div className="space-y-12 sm:space-y-16">
        {/* 1. Refined Editorial Hero */}
        <HomeHero />

        {/* 2. Continue Listening Section */}
        <ContinueListeningSection />

        {/* 3. Featured Audiobooks Section */}
        <FeaturedBooksSection />

        {/* 4. Explore by Category Section */}
        <CategorySection />

        {/* 5. Recent Teachings & Discourses */}
        <RecentTeachingsSection />

        {/* 6. Guided Meditation Section */}
        <MeditationSection />

        {/* 7. Quote of the Day Section */}
        <QuoteOfTheDaySection />

        {/* 8. Platform Footer */}
        <HomeFooter />
      </div>
    </AppShell>
  );
}
