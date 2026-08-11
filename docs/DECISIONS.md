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
