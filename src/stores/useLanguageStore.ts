"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Language, Dictionary } from "@/lib/i18n/types";
import { DEFAULT_LANGUAGE, getDictionary } from "@/lib/i18n/config";

interface LanguageState {
  language: Language;
  dictionary: Dictionary;
  setLanguage: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: DEFAULT_LANGUAGE,
      dictionary: getDictionary(DEFAULT_LANGUAGE),
      setLanguage: (lang: Language) =>
        set({
          language: lang,
          dictionary: getDictionary(lang),
        }),
    }),
    {
      name: "buddha_audio_language",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : ({} as Storage),
      ),
      partialize: (state) => ({ language: state.language }),
      onRehydrateStorage: () => (state) => {
        if (state && state.language) {
          state.dictionary = getDictionary(state.language);
        }
      },
    },
  ),
);
