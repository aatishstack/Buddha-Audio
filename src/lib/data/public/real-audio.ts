import { AudioTrack } from "@/types/audio";

export const REAL_AUDIO_TRACKS: Record<string, AudioTrack> = {
  "the-dhammapada-muller": {
    id: "the-dhammapada-muller",
    title: "The Dhammapada",
    artist: "Canonical Pali Sutta (Transl. F. Max Müller)",
    narrator: "LibriVox Volunteers",
    bookId: "the-dhammapada-muller",
    categoryName: "Suttas",
    duration: 13320, // 3h 42m
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia800302.us.archive.org/1/items/dhammapada_0810_librivox/dhammapada_01_muller_64kb.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "dham-ch1",
        title: "Chapter 1 — The Twin Verses (Yamakavagga)",
        startTime: 0,
        duration: 360,
      },
      {
        id: "dham-ch2",
        title: "Chapter 2 — Reflection (Appamadavagga)",
        startTime: 360,
        duration: 340,
      },
      {
        id: "dham-ch3",
        title: "Chapter 3 — Thought (Cittavagga)",
        startTime: 700,
        duration: 320,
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
    duration: 15300, // 4h 15m
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia800305.us.archive.org/12/items/life_of_buddha_1201_librivox/lifeofbuddha_01_herold_64kb.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "life-ch1",
        title: "Chapter 1 — King Suddhodana and Queen Maya",
        startTime: 0,
        duration: 480,
      },
      {
        id: "life-ch2",
        title: "Chapter 2 — The Birth of Siddhartha",
        startTime: 480,
        duration: 520,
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
    duration: 6900, // 1h 55m
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia800500.us.archive.org/19/items/jatakatales_1409_librivox/jatakatales_01_babbitt_64kb.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "jat-ch1",
        title: "Story 1 — The Monkey and the Crocodile",
        startTime: 0,
        duration: 240,
      },
      {
        id: "jat-ch2",
        title: "Story 2 — The Turtle That Couldn't Stop Talking",
        startTime: 240,
        duration: 210,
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
    duration: 19200, // 5h 20m
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia801509.us.archive.org/7/items/sermonsofabuddhistabbot_2004_librivox/sermonsofabuddhistabbot_01_soyen_64kb.mp3",
        quality: "standard",
      },
    ],
    chapters: [
      {
        id: "shaku-ch1",
        title: "Address 1 — Ignorance and Enlightenment",
        startTime: 0,
        duration: 600,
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
    duration: 22200, // 6h 10m
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia801901.us.archive.org/24/items/gleaningsinbuddhafields_1711_librivox/gleaningsinbuddhafields_01_hearn_64kb.mp3",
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
    duration: 9900, // 2h 45m
    coverImageUrl: null,
    sources: [
      {
        type: "external",
        url: "https://ia801608.us.archive.org/34/items/buddhist_catechism_1303_librivox/buddhistcatechism_01_olcott_64kb.mp3",
        quality: "standard",
      },
    ],
  },
};
