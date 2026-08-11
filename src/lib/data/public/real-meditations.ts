import { Meditation } from "@/types";
import { PUBLIC_SOURCES } from "./sources";

export const REAL_MEDITATIONS: Meditation[] = [
  {
    id: "med-anapanasati",
    title: "Ānāpānasati: 16 Steps of Breath Awareness",
    guideName: "Canonical Pali Practice",
    durationFormatted: "25m",
    level: "Beginner",
    technique: "Anapanasati",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
  {
    id: "med-metta",
    title: "Mettā Bhāvanā: Universal Loving-Kindness",
    guideName: "Canonical Pali Practice",
    durationFormatted: "20m",
    level: "Beginner",
    technique: "Metta Bhavana",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
  {
    id: "med-kayagatasati",
    title: "Kāyagatāsati: Mindfulness of the 32 Parts of Body",
    guideName: "Canonical Pali Practice",
    durationFormatted: "40m",
    level: "Intermediate",
    technique: "Kayagatasati",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
  {
    id: "med-vedana",
    title: "Vedanānupassanā: Contemplation of Feeling Tones",
    guideName: "Canonical Pali Practice",
    durationFormatted: "30m",
    level: "Advanced",
    technique: "Vipassana",
    sourceMetadata: PUBLIC_SOURCES.archive,
  },
];
