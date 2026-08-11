export interface Book {
  id: string;
  title: string;
  authorName: string;
  narratorName?: string;
  categoryName: string;
  coverImageUrl?: string | null;
  durationFormatted: string;
  description?: string;
  isFeatured?: boolean;
  publishYear?: number;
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
  publishedDate: string;
}

export interface Meditation {
  id: string;
  title: string;
  guideName: string;
  durationFormatted: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  source: string;
  verseNumber?: string;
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
