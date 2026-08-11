/**
 * Buddha Audio — Refined Editorial Design Tokens
 * 
 * Serene, calm, Buddhist-inspired color & typography palette:
 * - Parchment: Warm light background surface (#FDFBF7)
 * - Secondary surface: Warm parchment tone (#F8F4EC)
 * - Deep Charcoal: High-contrast primary text (#1C1917)
 * - Muted Charcoal: Secondary text (#57534E)
 * - Saffron: Spiritual gold accent (#D97706)
 * - Soft Saffron: Soft spiritual highlight (#FEF3C7)
 * - Headings: Cormorant Garamond
 * - Body/UI: Inter
 */

export const THEME_TOKENS = {
  colors: {
    parchment: {
      DEFAULT: "#FDFBF7",
      subtle: "#F8F4EC",
      muted: "#F2ECE1",
    },
    charcoal: {
      DEFAULT: "#1C1917",
      muted: "#57534E",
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
      serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
      sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
    },
  },
} as const;

export type ThemeTokens = typeof THEME_TOKENS;
