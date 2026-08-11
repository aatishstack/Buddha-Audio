export type LicenseType =
  | "public-domain"
  | "cc0"
  | "cc-by"
  | "cc-by-sa"
  | "permission-granted"
  | "external-reference-only";

export interface ContentSource {
  id: string;
  name: string; // e.g. "LibriVox", "Internet Archive", "Wikimedia Commons"
  homepage: string;
  sourceUrl: string;
  licenseType: LicenseType;
  licenseUrl: string;
  usageNotes?: string;
}

export interface Book {
  id: string;
  title: string;
  authorName: string;
  translatorName?: string;
  narratorName?: string;
  categoryName: string;
  coverImageUrl?: string | null;
  durationFormatted: string;
  description: string;
  language: string; // e.g. "English"
  originalLanguage?: string; // e.g. "Pali", "Sanskrit", "French"
  publishYear?: number;
  sourceMetadata: ContentSource;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  itemCount: number;
}

export interface Teaching {
  id: string;
  title: string;
  teacherName: string;
  categoryName: string;
  durationFormatted: string;
  historicalPeriod?: string; // e.g. "Early Pali Canon", "Thai Forest Tradition"
  sourceMetadata: ContentSource;
}

export interface Meditation {
  id: string;
  title: string;
  guideName: string;
  durationFormatted: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  technique: string; // e.g. "Anapanasati", "Vipassana", "Metta Bhavana"
  sourceMetadata: ContentSource;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  sourceTitle: string;
  verseNumber?: string;
  sourceUrl?: string;
}

export interface ListeningItem {
  id: string;
  bookTitle: string;
  chapterTitle: string;
  authorName: string;
  coverImageUrl?: string | null;
  durationFormatted: string;
  progressPercentage: number;
}
