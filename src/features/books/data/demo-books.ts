import { Book, ListeningItem } from "@/types";

export const DEMO_BOOKS: Book[] = [
  {
    id: "dhammapada-buddharakkhita",
    title: "The Dhammapada: Verses & Stories",
    authorName: "Acharya Buddharakkhita",
    narratorName: "Bhikkhu Anālayo",
    categoryName: "Dhammapada",
    durationFormatted: "3h 45m",
    description:
      "The Dhammapada is the best known and most widely appreciated text in the Pali Canon.",
    isFeatured: true,
    publishYear: 1985,
  },
  {
    id: "mindfulness-in-plain-english",
    title: "Mindfulness in Plain English",
    authorName: "Bhante Henepola Gunaratana",
    narratorName: "Henepola Gunaratana",
    categoryName: "Meditation",
    durationFormatted: "5h 12m",
    description:
      "A classic, practical guide to Vipassana meditation written with clarity and warmth.",
    isFeatured: true,
    publishYear: 1991,
  },
  {
    id: "majjhima-nikaya-bodhi",
    title: "The Middle Length Discourses (Majjhima Nikāya)",
    authorName: "Bhikkhu Bodhi",
    narratorName: "Bhikkhu Bodhi",
    categoryName: "Suttas",
    durationFormatted: "18h 30m",
    description:
      "152 discourses of the Buddha dealing with deep Dhamma doctrine and meditation practice.",
    isFeatured: true,
    publishYear: 1995,
  },
  {
    id: "life-of-the-buddha-ñanamoli",
    title: "The Life of the Buddha",
    authorName: "Bhikkhu Ñāṇamoli",
    narratorName: "Bhikkhu Ñāṇamoli",
    categoryName: "History",
    durationFormatted: "8h 15m",
    description:
      "Composed entirely from the Pali Canon texts, presenting the life of Gotama Buddha.",
    isFeatured: true,
    publishYear: 1972,
  },
  {
    id: "food-for-the-heart-ajahn-chah",
    title: "Food for the Heart: Dhamma Talks",
    authorName: "Ajahn Chah",
    narratorName: "Ajahn Amaro",
    categoryName: "Teachings",
    durationFormatted: "6h 40m",
    description:
      "Spoken teachings from the Thai Forest Tradition master Ajahn Chah.",
    isFeatured: true,
    publishYear: 2002,
  },
];

export const DEMO_CONTINUE_LISTENING: ListeningItem[] = [
  {
    id: "listen-1",
    bookTitle: "The Dhammapada: Verses & Stories",
    chapterTitle: "Chapter 1 — The Twin Verses (Yamakavagga)",
    authorName: "Acharya Buddharakkhita",
    durationFormatted: "45m left",
    progressPercentage: 35,
  },
  {
    id: "listen-2",
    bookTitle: "Mindfulness of Breathing (Ānāpānasati Sutta)",
    chapterTitle: "Section 2 — The Sixteen Steps of Breath Awareness",
    authorName: "Bhikkhu Bodhi",
    durationFormatted: "20m left",
    progressPercentage: 65,
  },
  {
    id: "listen-3",
    bookTitle: "Food for the Heart: Collected Talks",
    chapterTitle: "Talk 4 — Understanding Stillness in Action",
    authorName: "Ajahn Chah",
    durationFormatted: "12m left",
    progressPercentage: 80,
  },
];
