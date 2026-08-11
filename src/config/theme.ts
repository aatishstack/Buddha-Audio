/**
 * Buddha Audio — Design System Tokens & Constants
 *
 * Serene, calm, Buddhist-inspired color palette:
 * - Parchment: Warm cream background surfaces (#FDFBF7)
 * - Deep Charcoal: High contrast, calm primary text (#1C1917)
 * - Saffron / Gold: Warm spiritual accent color (#D97706)
 */

export const THEME_TOKENS = {
  colors: {
    parchment: {
      DEFAULT: "#FDFBF7",
      subtle: "#F8F4EC",
      muted: "#F3EEE3",
    },
    charcoal: {
      DEFAULT: "#1C1917",
      muted: "#44403C",
      light: "#78716C",
    },
    saffron: {
      DEFAULT: "#D97706",
      light: "#FEF3C7",
      dark: "#B45309",
    },
    border: {
      subtle: "#E7E5E4",
      DEFAULT: "#D6D3D1",
    },
  },
  typography: {
    fontFamily: {
      sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      serif: ["var(--font-serif)", "Georgia", "serif"],
    },
  },
} as const;

export type ThemeTokens = typeof THEME_TOKENS;
