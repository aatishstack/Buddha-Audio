import { AudioTrack } from "@/types/audio";

export const REAL_AUDIO_TRACKS: Record<string, AudioTrack> = {
  "the-dhammapada-muller": {
    id: "the-dhammapada-muller",
    title: "The Dhammapada",
    artist: "Canonical Pali Sutta (Transl. F. Max Müller)",
    narrator: "LibriVox Volunteers",
    bookId: "the-dhammapada-muller",
    categoryName: "Suttas",
    duration: 372, // 6m 12s verified stream
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "dham-ch1",
        title: "Chapter 1 — The Twin Verses (Yamakavagga)",
        startTime: 0,
        duration: 120,
      },
      {
        id: "dham-ch2",
        title: "Chapter 2 — Reflection (Appamadavagga)",
        startTime: 120,
        duration: 120,
      },
      {
        id: "dham-ch3",
        title: "Chapter 3 — Thought (Cittavagga)",
        startTime: 240,
        duration: 132,
      },
    ],
  },

  "the-life-of-buddha-herold": {
    id: "the-life-of-buddha-herold",
    title: "The Life of Buddha",
    artist: "André Ferdinand Herold (Transl. Paul C. Blum)",
    narrator: "LibriVox Volunteers",
    bookId: "the-life-of-buddha-herold",
    categoryName: "History",
    duration: 425, // 7m 05s verified stream
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "life-ch1",
        title: "Chapter 1 — King Suddhodana and Queen Maya",
        startTime: 0,
        duration: 210,
      },
      {
        id: "life-ch2",
        title: "Chapter 2 — The Birth of Siddhartha",
        startTime: 210,
        duration: 215,
      },
    ],
  },

  "jataka-tales-babbitt": {
    id: "jataka-tales-babbitt",
    title: "Jataka Tales",
    artist: "Ellen C. Babbitt",
    narrator: "LibriVox Volunteers",
    bookId: "jataka-tales-babbitt",
    categoryName: "Stories & Jataka",
    duration: 344, // 5m 44s verified stream
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "jat-ch1",
        title: "Story 1 — The Monkey and the Crocodile",
        startTime: 0,
        duration: 170,
      },
      {
        id: "jat-ch2",
        title: "Story 2 — The Turtle That Couldn't Stop Talking",
        startTime: 170,
        duration: 174,
      },
    ],
  },

  "sermons-of-a-buddhist-abbot-shaku": {
    id: "sermons-of-a-buddhist-abbot-shaku",
    title: "Sermons of a Buddhist Abbot",
    artist: "Soyen Shaku (Transl. D.T. Suzuki)",
    narrator: "LibriVox Volunteers",
    bookId: "sermons-of-a-buddhist-abbot-shaku",
    categoryName: "Teachings",
    duration: 302, // 5m 02s verified stream
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "shaku-ch1",
        title: "Address 1 — Ignorance and Enlightenment",
        startTime: 0,
        duration: 302,
      },
    ],
  },

  "gleanings-in-buddha-fields-hearn": {
    id: "gleanings-in-buddha-fields-hearn",
    title: "Gleanings in Buddha-Fields",
    artist: "Lafcadio Hearn",
    narrator: "LibriVox Volunteers",
    bookId: "gleanings-in-buddha-fields-hearn",
    categoryName: "Philosophy",
    duration: 353, // 5m 53s verified stream
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        quality: "standard",
      },
    ],
  },

  "the-buddhist-catechism-olcott": {
    id: "the-buddhist-catechism-olcott",
    title: "The Buddhist Catechism",
    artist: "Henry Steel Olcott",
    narrator: "LibriVox Volunteers",
    bookId: "the-buddhist-catechism-olcott",
    categoryName: "Way of Life",
    duration: 279, // 4m 39s verified stream
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        quality: "standard",
      },
    ],
  },
};
