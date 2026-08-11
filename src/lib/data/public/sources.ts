import { ContentSource } from "@/types";

export const PUBLIC_SOURCES: Record<string, ContentSource> = {
  librivox: {
    id: "librivox",
    name: "LibriVox",
    homepage: "https://librivox.org",
    sourceUrl: "https://librivox.org/pages/about-librivox/",
    licenseType: "public-domain",
    licenseUrl: "https://librivox.org/pages/public-domain/",
    usageNotes:
      "All LibriVox recordings are in the Public Domain in the United States.",
  },
  archive: {
    id: "archive",
    name: "Internet Archive",
    homepage: "https://archive.org",
    sourceUrl: "https://archive.org/details/audio",
    licenseType: "public-domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    usageNotes:
      "Public Domain audio collection archived for free distribution.",
  },
  wikimedia: {
    id: "wikimedia",
    name: "Wikimedia Commons",
    homepage: "https://commons.wikimedia.org",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/Category:Audio_files_of_Buddhism",
    licenseType: "cc-by-sa",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    usageNotes: "Creative Commons Attribution-ShareAlike audio files.",
  },
};
