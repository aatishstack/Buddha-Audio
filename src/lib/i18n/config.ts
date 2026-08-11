import { Language, Dictionary } from "./types";
import { en } from "./dictionaries/en";
import { hi } from "./dictionaries/hi";
import { mr } from "./dictionaries/mr";

export const DEFAULT_LANGUAGE: Language = "en";

export const SUPPORTED_LANGUAGES: {
  code: Language;
  name: string;
  nativeName: string;
}[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
];

export const DICTIONARIES: Record<Language, Dictionary> = {
  en,
  hi,
  mr,
};

export function getDictionary(lang: Language): Dictionary {
  return DICTIONARIES[lang] || DICTIONARIES[DEFAULT_LANGUAGE];
}
