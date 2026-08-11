import { Category } from "@/types";

export const REAL_CATEGORIES: Category[] = [
  {
    id: "cat-suttas",
    name: "Suttas",
    slug: "suttas",
    description: "Canonical discourses of the Buddha from the Pali Nikāyas.",
    iconName: "Scroll",
    itemCount: 1,
  },
  {
    id: "cat-teachings",
    name: "Teachings",
    slug: "teachings",
    description:
      "Core Dhamma talks, lectures, and commentary by revered Buddhist masters.",
    iconName: "BookOpen",
    itemCount: 1,
  },
  {
    id: "cat-meditation",
    name: "Meditation",
    slug: "meditation",
    description: "Guided Vipassana, Samatha, and Metta meditation sessions.",
    iconName: "HeartHandshake",
    itemCount: 1,
  },
  {
    id: "cat-stories",
    name: "Stories & Jataka",
    slug: "stories",
    description:
      "Spiritual allegories, Jataka tales, and inspiring biographical accounts.",
    iconName: "Sparkles",
    itemCount: 1,
  },
  {
    id: "cat-philosophy",
    name: "Philosophy",
    slug: "philosophy",
    description:
      "In-depth explorations of Abhidhamma, dependent origination, and ethics.",
    iconName: "Compass",
    itemCount: 1,
  },
  {
    id: "cat-way-of-life",
    name: "Way of Life",
    slug: "way-of-life",
    description:
      "Practical Buddhist wisdom for mindful daily living and relationships.",
    iconName: "Sun",
    itemCount: 1,
  },
];

export interface CategoriesRepository {
  getAllCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
}

export class DemoCategoriesRepository implements CategoriesRepository {
  async getAllCategories(): Promise<Category[]> {
    return REAL_CATEGORIES;
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return REAL_CATEGORIES.find((c) => c.slug === slug) || null;
  }
}
