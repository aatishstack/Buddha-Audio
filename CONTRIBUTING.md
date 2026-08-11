# Contributing to Buddha Audio

Welcome to the **Buddha Audio** open-source project! We appreciate contributions from developers, designers, monastics, and Dhamma practitioners worldwide.

## Core Maintainers & Collaborators

- **Aatish** (Lead Architect & Developer)
- **Pallavi Bhagat** (Full-Stack Engineer & Collaborator)

---

## Development Setup

### 1. Prerequisites

- Node.js (v20+ recommended)
- npm (v10+ recommended)
- Git

### 2. Initial Setup

```bash
git clone https://github.com/Buddha-Audio/buddha-audio.git
cd buddha-audio
npm install
cp .env.example .env.local
```

### 3. Local Development Scripts

- `npm run dev`: Start Next.js development server.
- `npm run build`: Compile Web production build (SSR/ISR/SEO).
- `npm run build:mobile`: Compile Mobile static export build (`BUILD_TARGET=mobile`).
- `npm run lint`: Run ESLint checks.

---

## Git Workflow & Branching Strategy

### Branch Naming Conventions

- **Production Branch**: `main` (Protected; merges require PR review & passing CI checks).
- **Development Branch**: `develop` (Staging & feature integration).
- **Feature Branches**: `feature/<feature-name>` (e.g. `feature/audio-player`, `feature/search`, `feature/admin-cms`, `feature/offline-downloads`).
- **Fix Branches**: `fix/<bug-name>` (e.g. `fix/audio-source-fallback`, `fix/mobile-layout`).
- **Maintenance Branches**: `chore/<task-name>` (e.g. `chore/update-dependencies`, `chore/docs`).

### Pull Request Process

1. Create a feature branch from `develop`.
2. Commit changes using Conventional Commits (`feat: ...`, `fix: ...`, `docs: ...`, `chore: ...`).
3. Ensure local verification passes cleanly: `npm run lint` and `npm run build`.
4. Open a Pull Request targeting `develop`.
5. Require peer review approval from Aatish or Pallavi Bhagat before merging.

---

## Code Quality & Security Standards

- **Strict TypeScript**: Do not use `any` unless explicitly justified.
- **No Secrets**: Never commit real API keys, Supabase service keys, or R2 credentials.
- **Dual Build Compatibility**: Ensure code does not rely on server-only Node.js modules in components that execute within mobile static export builds.
