import { Teaching } from "@/types";
import { PUBLIC_SOURCES } from "./sources";

export const REAL_TEACHINGS: Teaching[] = [
  {
    id: "teaching-mulapariyaya",
    title: "Mūlapariyāya Sutta: The Root of All Things",
    teacherName: "Canonical Discourse of the Buddha",
    categoryName: "Suttas",
    durationFormatted: "45m",
    historicalPeriod: "Early Pali Canon (Majjhima Nikāya 1)",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
  {
    id: "teaching-sabbasava",
    title: "Sabbāsava Sutta: All the Taints",
    teacherName: "Canonical Discourse of the Buddha",
    categoryName: "Suttas",
    durationFormatted: "38m",
    historicalPeriod: "Early Pali Canon (Majjhima Nikāya 2)",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
  {
    id: "teaching-satipatthana",
    title: "Mahā-satipaṭṭhāna Sutta: The Great Discourse on Mindfulness",
    teacherName: "Canonical Discourse of the Buddha",
    categoryName: "Meditation",
    durationFormatted: "1h 15m",
    historicalPeriod: "Early Pali Canon (Dīgha Nikāya 22)",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
  {
    id: "teaching-anattalakkhana",
    title: "Anattalakkhaṇa Sutta: Discourse on Non-Self",
    teacherName: "Canonical Discourse of the Buddha",
    categoryName: "Philosophy",
    durationFormatted: "28m",
    historicalPeriod: "Early Pali Canon (Saṃyutta Nikāya 22.59)",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
];
