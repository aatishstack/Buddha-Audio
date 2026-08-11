import { Category } from "@/types";

export const DEMO_CATEGORIES: Category[] = [
  {
    id: "cat-teachings",
    name: "Teachings",
    slug: "teachings",
    description:
      "Core Dhamma talks, lectures, and commentary by revered Buddhist masters.",
    iconName: "BookOpen",
    itemCount: 42,
  },
  {
    id: "cat-suttas",
    name: "Suttas",
    slug: "suttas",
    description: "Canonical discourses of the Buddha from the Pali Nikāyas.",
    iconName: "Scroll",
    itemCount: 88,
  },
  {
    id: "cat-meditation",
    name: "Meditation",
    slug: "meditation",
    description: "Guided Vipassana, Samatha, and Metta meditation sessions.",
    iconName: "HeartHandshake",
    itemCount: 35,
  },
  {
    id: "cat-stories",
    name: "Stories & Jataka",
    slug: "stories",
    description:
      "Spiritual allegories, Jataka tales, and inspiring biographical accounts.",
    iconName: "Sparkles",
    itemCount: 29,
  },
  {
    id: "cat-philosophy",
    name: "Philosophy",
    slug: "philosophy",
    description:
      "In-depth explorations of Abhidhamma, dependent origination, and ethics.",
    iconName: "Compass",
    itemCount: 24,
  },
  {
    id: "cat-way-of-life",
    name: "Way of Life",
    slug: "way-of-life",
    description:
      "Practical Buddhist wisdom for mindful daily living and relationships.",
    iconName: "Sun",
    itemCount: 31,
  },
];
