# Buddha Audio — Project Architecture Document (Dual-Target Architecture)

## 1. Executive Summary & Core Principle

**Buddha Audio** is a production-quality, open-source Buddhist knowledge and audio platform engineered for the global Buddhist community.

### Primary Architectural Principle

- **Web First**: The Web Application deployed on Vercel is the primary product. Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), dynamic metadata, and search engine optimization (SEO) are first-class requirements. Newly published content is immediately accessible and indexable without rebuilding the application.
- **Mobile Delivery Layer**: Capacitor native Android (`@capacitor/android`) and iOS (`@capacitor/ios`) apps consume a dedicated static export build target (`BUILD_TARGET=mobile`), packaging web assets into native WebViews without compromising the primary web architecture.

---

## 2. Verified Technology Stack & Version Status

| Layer                         | Technology                       | Verified Production Release    | Stability & Selection Rationale                                                                                                                                   |
| :---------------------------- | :------------------------------- | :----------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework**                 | **Next.js**                      | **v16.2.11** (App Router, TS)  | **Active LTS Release** (Official July 2026 security release). Production baseline for web (SSR/ISR) and mobile (`BUILD_TARGET=mobile`).                           |
| **Language**                  | **TypeScript**                   | **v5.5+**                      | Production Stable. Strict type safety across database schemas, audio resolver, and API boundaries.                                                                |
| **Styling**                   | **Tailwind CSS**                 | **v3.4+**                      | Production Stable. Serene design tokens: Warm Parchment (`#FDFBF7`), Charcoal (`#1C1917`), Saffron (`#D97706`).                                                   |
| **Icons & UI Primitives**     | **Lucide Icons & Framer Motion** | **v0.400+ & v11+**             | Production Stable. Serene icons and smooth, restrained animations.                                                                                                |
| **Client State**              | **Zustand**                      | **v4.5+**                      | Production Stable. Global persistent Audio Engine store (playback state, queue, seek, sleep timer).                                                               |
| **Server State Caching**      | **TanStack React Query**         | **v5.50+**                     | Production Stable. Client-side data fetching and state caching layer.                                                                                             |
| **Database Engine**           | **Supabase PostgreSQL**          | **PostgreSQL 15+**             | Managed Cloud DB. Relational tables, foreign keys, GIN full-text search indexes.                                                                                  |
| **Authentication**            | **Supabase Auth**                | **Supabase Client SDK v2.45+** | Production Stable. Identity provider, JWT sessions, Email, Magic link, and local guest state sync.                                                                |
| **Authorization / Isolation** | **Supabase Row Level Security**  | **PostgreSQL RLS Policies**    | Hard engine-level security boundary enforcing per-user data isolation.                                                                                            |
| **Database Access / ORM**     | **Drizzle ORM**                  | **v0.33+**                     | Production Stable. Type-safe SQL schema definitions, migrations, and server-side CLI operations.                                                                  |
| **Media Storage**             | **Cloudflare R2**                | **S3 API Compatible**          | Custom media hosting and fallback mirrors ($0 egress fees).                                                                                                       |
| **Mobile Native Bridge**      | **Capacitor JS**                 | **v8.4.2**                     | **Latest Verified Production Stable** (Official npm / Ionic GitHub releases). `@capacitor/core`, `@capacitor/android`, `@capacitor/ios`, `@capacitor/filesystem`. |

---

## 3. High-Level Dual-Target Architecture

```mermaid
graph TD
    subgraph Primary Web Architecture (Vercel)
        W1["Next.js 16.2.11 Active LTS App Router"]
        W2["Server Components / SSR / ISR Caching"]
        W3["Dynamic OpenGraph & Metadata API"]
    end

    subgraph Mobile Delivery Architecture (Capacitor)
        M1["Capacitor Mobile Target Build (BUILD_TARGET=mobile)"]
        M2["Next.js Conditional Static Export (output: 'export')"]
        M3["Capacitor v8.4.2 Native Android & iOS WebViews"]
    end

    subgraph Shared Database & Security Boundaries
        DB1["Supabase Auth (Identity & Sessions)"]
        DB2["Supabase Row Level Security (RLS Authorization)"]
        DB3["Supabase PostgreSQL Engine"]
        DB4["Drizzle ORM (Server Schemas & Migrations)"]
    end

    subgraph Media & Storage Infrastructure
        S1["AudioSourceResolver Service"]
        S2["External Direct Legally-Usable Audio URLs"]
        S3["Cloudflare R2 Bucket (Hosted Media / Mirrors)"]
    end

    W1 --> W2
    W2 --> W3
    W2 --> DB2

    M1 --> M2
    M2 --> M3
    M3 --> DB2

    DB2 --> DB3
    DB4 --> DB3

    W1 --> S1
    M3 --> S1

    S1 --> S2
    S1 --> S3
```

---

## 4. Web vs Mobile Build Architecture

### A. Web Build Target (`BUILD_TARGET=web` / default)

- **Deployment**: Vercel Edge & Serverless platform.
- **Rendering**: Hybrid Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), and React Server Components.
- **Dynamic Content**: Newly published books, chapters, and articles appear immediately on the web without rebuilding the site.
- **SEO & Social Sharing**: Server-rendered HTML tags, dynamic OpenGraph image generation, and JSON-LD structured schema markup (`Audiobook`, `Book`, `Article`, `BreadcrumbList`).

### B. Mobile Build Target (`BUILD_TARGET=mobile`)

- **Deployment**: Native Android APK/AAB and iOS App Store binaries via Capacitor v8.4.2.
- **Configuration**: Triggered by `BUILD_TARGET=mobile npm run build`. In `next.config.ts`, `output` conditionally evaluates:
  ```typescript
  const isMobile = process.env.BUILD_TARGET === "mobile";

  const nextConfig: NextConfig = {
    output: isMobile ? "export" : undefined,
    images: {
      unoptimized: isMobile,
    },
    trailingSlash: isMobile,
  };
  ```
- **Data Execution**: Mobile WebViews fetch dynamic content directly from Supabase PostgreSQL via Supabase Client SDK under RLS policies and TanStack Query caching.

---

## 5. Dynamic Route Strategy Matrix

| Route                | Web Target Rendering (Vercel)                    | Mobile Target Rendering (Capacitor)                                       | Rationale & SEO Strategy                                                           |
| :------------------- | :----------------------------------------------- | :------------------------------------------------------------------------ | :--------------------------------------------------------------------------------- |
| `/books/[slug]`      | **ISR** (`revalidate = 3600`) + **SSR Fallback** | Statically generated via `generateStaticParams()` + Client fetch fallback | Primary SEO landing page for audiobooks. Fully server-rendered with schema markup. |
| `/articles/[slug]`   | **ISR** (`revalidate = 3600`) + **SSR Fallback** | Statically generated via `generateStaticParams()` + Client fetch fallback | Educational content indexing. Server-rendered with dynamic OpenGraph tags.         |
| `/categories/[slug]` | **ISR** (`revalidate = 86400`)                   | Statically generated via `generateStaticParams()`                         | Category catalog pages. Statically cached and revalidated daily.                   |
| `/authors/[slug]`    | **ISR** (`revalidate = 86400`)                   | Statically generated via `generateStaticParams()`                         | Author profile pages. Server-rendered with author bio schema markup.               |
| `/suttas/[slug]`     | **ISR** (`revalidate = 3600`)                    | Statically generated via `generateStaticParams()`                         | Canonical Sutta text & audio playback pages.                                       |

---

## 6. Database & Audio Resolver Boundaries

- **Database Boundary**: Supabase PostgreSQL = Database Engine. Supabase Auth = Authentication Engine. Supabase RLS = Authorization and data isolation. Drizzle ORM = Server-side schema definitions, migrations, and CLI management. Client app code uses Supabase Client SDK under RLS.
- **Source-First Audio Boundary**: Primary stream = Direct legally-usable external URL $\rightarrow$ Fallback stream = Secondary direct URL $\rightarrow$ Self-hosted = Cloudflare R2. Scraping, bypassing hotlink protection, or extracting protected media is strictly prohibited. Licensing must be verified and recorded **per item**.
