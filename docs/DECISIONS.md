# Buddha Audio — Architecture Decision Records (ADR)

## ADR-001: Next.js v16.2.11 (Active LTS) with Conditional Dual Build Architecture

- **Status**: Approved (August 2026)
- **Context**: The web application requires a rock-solid, production-tested Active LTS baseline with security releases. The web application is the primary product requiring first-class SEO, SSR, and ISR. Capacitor requires static assets for offline native WebViews.
- **Decision**: Adopt Next.js v16.2.11 (Active LTS as of the July 2026 official release) with conditional build targets in `next.config.ts`. Default `npm run build` produces a full SSR/ISR Vercel Web application. `BUILD_TARGET=mobile npm run build` produces a static export target specifically for Capacitor v8.4.2 native mobile packaging.
- **Consequences**: Production stability guaranteed by Active LTS channel; web application retains full server rendering, instant content availability, and dynamic metadata without sacrificing mobile packaging capabilities.

## ADR-002: Dynamic Route Incremental Static Regeneration (ISR) Strategy

- **Status**: Approved
- **Context**: Need high search engine indexing performance for `/books/[slug]`, `/articles/[slug]`, `/categories/[slug]`, `/authors/[slug]` without rebuilding the site for every new content item.
- **Decision**: Configure dynamic routes with ISR (`revalidate = 3600`) and SSR fallback on the web target. Mobile target uses `generateStaticParams()` combined with client-side TanStack Query fetching.
- **Consequences**: First-class SEO on the web and fast static execution inside mobile WebViews.

## ADR-003: Capacitor v8.4.2 Verified Production Stable Baseline

- **Status**: Approved
- **Context**: Need the current verified stable native Android and iOS packaging framework from official release sources.
- **Decision**: Adopt Capacitor v8.4.2 (`@capacitor/core`, `@capacitor/android`, `@capacitor/ios`, `@capacitor/filesystem`).
- **Consequences**: Verified production stable mobile bridge supporting native audio filesystem storage and lock-screen MediaSession controls.

## ADR-004: Explicit Database & Auth Boundaries

- **Status**: Approved
- **Context**: Prevent duplicate data access layers and messy architecture.
- **Decision**: Assign strict single responsibilities: Supabase PostgreSQL (DB Engine), Supabase Auth (Identity), Supabase RLS (Authorization & Isolation), Drizzle ORM (Schemas & Migrations).
- **Consequences**: Clean separation of concerns with engine-level data security.

## ADR-005: Refined Editorial Typography & Warm Parchment Visual System

- **Status**: Approved (August 2026 Design Refinement Pass)
- **Context**: Avoid generic black-heavy AI/SaaS dashboard aesthetic; project must feel like a premium, human-designed Buddhist publishing and audio application.
- **Decision**: Pinned heading typography to `Cormorant Garamond` (Serif) and UI/body to `Inter` (Sans-Serif). Established a 70–80% warm parchment (`#FDFBF7`), 15–25% deep charcoal (`#1C1917`), and 5–10% saffron gold (`#D97706`) color balance. Replaced oversized pill container headers with clean, subtle navigation menus.
- **Consequences**: Calm, spiritual, timeless visual identity matching the reference design.

## ADR-006: Repository Interface Data Abstraction Strategy

- **Status**: Approved (August 2026 Step 5)
- **Context**: Prevent UI components from importing demo data files directly (`demo-books.ts`, etc.) so that switching from in-memory demo data to Supabase database queries requires zero UI component rewrites.
- **Decision**: All domain data is accessed through repository interfaces (`BooksRepository`, `CategoriesRepository`, `TeachingsRepository`, `MeditationRepository`, `QuotesRepository`) instantiated via a central `RepositoryFactory` (`src/lib/data/repository-factory.ts`) driven by `CURRENT_DATA_SOURCE`.
- **Consequences**: Complete decoupling of UI presentation components from data storage implementations.

## ADR-007: Application UI Language Decoupled from Content Language

- **Status**: Approved (August 2026 Step 5)
- **Context**: Need clean architecture for multilingual interface translation without confusing application UI language with audio track content language.
- **Decision**: Treat application UI language (`en`, `hi`, `mr`) as an independent system driven by client-side translation dictionaries (`src/lib/i18n/dictionaries/`), while content items retain independent language metadata (`content.language`).
- **Consequences**: Application interface can switch seamlessly between English, Hindi, and Marathi without requiring forced machine translations of original audio titles.

## ADR-008: Multilingual UI Language Foundation (English, Hindi, Marathi)

- **Status**: Approved (August 2026 Step 5)
- **Context**: Support initial core languages (English, Hindi, Marathi) for Buddhist practitioners in India and globally.
- **Decision**: Implemented client-side Zustand language store (`useLanguageStore`) with `localStorage` persistence (`buddha_audio_language`) compatible with Web, PWA, and Capacitor WebViews. Added standard, natural Hindi (`hi`) and Marathi (`mr`) dictionaries preserving authentic Pali Buddhist terms.
- **Consequences**: Reactive language switching across all navigation bars, home sections, settings, and profile screens.

## ADR-009: Audio Engine Separation from UI

- **Status**: Approved (August 2026 Step 6)
- **Context**: React UI components must never directly instantiate, manipulate, or own `HTMLAudioElement`.
- **Decision**: HTML audio element ownership is isolated strictly within the singleton `AudioEngine` (`src/lib/audio/audio-engine.ts`). React UI components communicate exclusively via `useAudioStore` (`src/stores/useAudioStore.ts`). Audio sources are resolved dynamically via `AudioSourceResolver` supporting local files, Cloudflare R2, and external direct audio URLs.
- **Consequences**: Zero duplicate audio instances, clean MediaSession lock-screen controls, race-condition cancellation tokens, and full-screen modal/mini-player sync across all devices.

## ADR-010: First-Party Playback with Source-Backed Content

- **Status**: Approved (August 2026 Step 7)
- **Context**: Buddha Audio must own the product playback experience (`MiniPlayer`, `FullPlayer`, `AudioEngine`), streaming legally usable direct audio URLs without redirecting users away to third-party web pages.
- **Decision**: Sourced real public domain Buddhist books, suttas, and audio tracks from LibriVox and Internet Archive. All direct playable MP3 streams play inside Buddha Audio's existing `AudioEngine`. Every catalog item includes explicit source metadata (`sourceName`, `sourceUrl`, `licenseType`, `licenseUrl`). New users see no fabricated listening progress until they actually play audio.
- **Consequences**: Authentic, production-grade Buddhist catalog with 100% in-app audio streaming.
