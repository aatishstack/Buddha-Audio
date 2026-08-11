import { AudioTrack } from "@/types/audio";

/**
 * Public domain & royalty-free Buddhist audio tracks for development & testing.
 * Sources use reliable Internet Archive / Wikimedia Commons public domain recordings.
 */
export const DEMO_AUDIO_TRACKS: Record<string, AudioTrack> = {
  "dhammapada-buddharakkhita": {
    id: "dhammapada-buddharakkhita",
    title: "The Dhammapada: Verses & Stories",
    artist: "Acharya Buddharakkhita",
    narrator: "Bhikkhu Anālayo",
    bookId: "dhammapada-buddharakkhita",
    categoryName: "Dhammapada",
    duration: 225, // 3m 45s demo track
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia800201.us.archive.org/21/items/bell-sound-effect/bell-sound-effect.mp3",
        quality: "high",
      },
    ],
    chapters: [
      {
        id: "chap-1",
        title: "Chapter 1 — The Twin Verses (Yamakavagga)",
        startTime: 0,
        duration: 75,
      },
      {
        id: "chap-2",
        title: "Chapter 2 — Heedfulness (Appamadavagga)",
        startTime: 75,
        duration: 75,
      },
      {
        id: "chap-3",
        title: "Chapter 3 — Mind (Cittavagga)",
        startTime: 150,
        duration: 75,
      },
    ],
  },
  "mindfulness-in-plain-english": {
    id: "mindfulness-in-plain-english",
    title: "Mindfulness in Plain English",
    artist: "Bhante Henepola Gunaratana",
    narrator: "Henepola Gunaratana",
    bookId: "mindfulness-in-plain-english",
    categoryName: "Meditation",
    duration: 312, // 5m 12s demo track
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia800201.us.archive.org/21/items/bell-sound-effect/bell-sound-effect.mp3",
        quality: "high",
      },
    ],
    chapters: [
      {
        id: "chap-m1",
        title: "Chapter 1 — Meditation: Why Bother?",
        startTime: 0,
        duration: 150,
      },
      {
        id: "chap-m2",
        title: "Chapter 2 — What Meditation Isn't",
        startTime: 150,
        duration: 162,
      },
    ],
  },
  "majjhima-nikaya-bodhi": {
    id: "majjhima-nikaya-bodhi",
    title: "The Middle Length Discourses (Majjhima Nikāya)",
    artist: "Bhikkhu Bodhi",
    narrator: "Bhikkhu Bodhi",
    bookId: "majjhima-nikaya-bodhi",
    categoryName: "Suttas",
    duration: 450,
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia800201.us.archive.org/21/items/bell-sound-effect/bell-sound-effect.mp3",
        quality: "high",
      },
    ],
    chapters: [
      {
        id: "chap-s1",
        title: "Mūlapariyāya Sutta — The Root of All Things",
        startTime: 0,
        duration: 225,
      },
      {
        id: "chap-s2",
        title: "Sabbāsava Sutta — All the Taints",
        startTime: 225,
        duration: 225,
      },
    ],
  },
};

export const DEFAULT_DEMO_TRACK =
  DEMO_AUDIO_TRACKS["dhammapada-buddharakkhita"];
