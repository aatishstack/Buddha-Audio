# Buddha Audio — Global Buddhist Knowledge & Audio Platform

> **Buddha Audio** is a serene, open-source Buddhist knowledge and audio platform engineered for the global Buddhist community across Web, PWA, Android, and iOS.

---

## 🌟 Overview & Product Purpose

Buddha Audio brings together Buddhist audiobooks, Dhamma teachings, Sutta recitations, guided meditations, inspirational stories (including Jataka tales), articles, and quotes into a unified, distraction-free digital sanctuary.

Designed with warm parchment surfaces (`#FDFBF7`), deep charcoal typography (`#1C1917`), and subtle saffron accents (`#D97706`), the platform provides a calm space for Monastics, lay practitioners, daily meditators, and scholars worldwide.

---

## 🛠️ Architecture Overview

Buddha Audio is architected with a **Dual-Target Build System**:

```text
                               ┌──► Web Target (Vercel) ──► SSR / ISR / SEO / Metadata
Next.js 16.2.11 (Active LTS) ──┤
                               └──► Mobile Target (Capacitor 8.4.2) ──► Static Export ──► Android / iOS
```

- **Web Application Target**: Deployed on Vercel with full Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), dynamic OpenGraph tags, and search engine optimization (SEO).
- **Mobile Application Target**: Packaged natively via Capacitor v8.4.2 into Android and iOS WebViews, utilizing client-side data fetching via Supabase Client SDK and TanStack Query.
- **Source-First Audio Resolver**: Streams external direct legally-usable audio URLs first, fallback URLs second, and Cloudflare R2 only when self-hosting is required.

---

## 🔬 Tech Stack Summary

- **Framework**: Next.js v16.2.11 (App Router, TypeScript strict mode)
- **Styling**: Tailwind CSS & Lucide Icons
- **Client State**: Zustand (Global Audio Engine)
- **Server State**: TanStack React Query
- **Database & Auth**: Supabase PostgreSQL & Supabase Auth
- **Security**: Supabase Row Level Security (RLS)
- **Database Access**: Drizzle ORM (Schema definitions & migrations)
- **Media Storage**: Cloudflare R2 Storage ($0 egress fees)
- **Mobile Packaging**: Capacitor v8.4.2 (`@capacitor/android`, `@capacitor/ios`, `@capacitor/filesystem`)

---

## 🚀 Development Setup

### 1. Clone & Install

```bash
git clone https://github.com/Buddha-Audio/buddha-audio.git
cd buddha-audio
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

### 3. Available Scripts

- `npm run dev`: Start Next.js development server at `http://localhost:3000`.
- `npm run build`: Compile Web production build with full SSR/ISR.
- `npm run build:mobile`: Compile Mobile static export build (`BUILD_TARGET=mobile`).
- `npm run lint`: Run ESLint check.

---

## 🌿 Git & Collaboration Workflow

### Primary Maintainers

- **Aatish** (Lead Architect & Developer)
- **Pallavi Bhagat** (Full-Stack Engineer & Collaborator)

### Branch Structure

- `main`: Protected production branch.
- `develop`: Integration & staging branch.
- `feature/*`: Short-lived feature branches.
- `fix/*`: Bugfix branches.
- `chore/*`: Tooling and documentation maintenance.

---

## 📜 Licensing Disclaimer

- **Software Codebase**: MIT License (allows global community contribution and self-hosting).
- **Educational Content Disclaimer**: Third-party Buddhist texts, translations, audio narrations, cover artwork, and media files are governed by separate content licenses (Public Domain, Creative Commons, or permissioned agreements) explicitly tracked per item in `content_licenses`.
