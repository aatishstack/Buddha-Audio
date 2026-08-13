# Buddha Audio

> An open-source Buddhist knowledge and audio platform engineered for the global community, providing a calm, distraction-free listening experience across Web, PWA, Android, and iOS.

---

## 🎯 Mission & Product Purpose

Buddha Audio is designed to unite Buddhist audiobooks, Dhamma teachings, canonical Sutta recitations, guided meditations, inspirational Buddhist literature, articles, and daily quotes into a peaceful digital sanctuary.

### Core Objectives:

- **Buddhist Audiobooks**: Full public-domain audiobook catalog with verified sources.
- **Dhamma Teachings & Suttas**: Curated spiritual discourses and canonical Pali suttas.
- **Meditation & Stories**: Guided meditation sessions and classic Jataka tales.
- **Multilingual Access**: Multilingual UI supporting English, Hindi, and Marathi.
- **Calm Listening Experience**: Serene visual aesthetics (warm parchment `#FDFBF7`, deep charcoal `#1C1917`, saffron accents `#D97706`) paired with an intuitive audio player.

---

## 🚦 Project Status

**Current Status**: **Early Development / MVP**

> [!NOTE]
> Buddha Audio is currently in early MVP status. Audio engine architecture, responsive UI components, real public-domain catalog abstractions, and multilingual settings are active. Database persistence (Supabase) and cloud media hosting (R2) are planned for future backend phases.

---

## ✨ Available Features

- **Responsive Web UI**: Fluid, mobile-first design adapting seamlessly from mobile to desktop.
- **Real Buddhist Catalog**: 6 verified public-domain works with accurate source and licensing metadata.
- **Audio Engine & Player**: Singleton `AudioEngine` powering persistent `MiniPlayer` and expandable `FullPlayer`.
- **Media Session API Integration**: System lock-screen and notification bar controls.
- **Multilingual UI**: Seamless switching between English, Hindi, and Marathi UI translations.
- **User Settings & Profile**: Configurable playback speed, sleep timer, auto-play options, and user preferences.
- **Data Repository Abstraction**: Modular data provider architecture separating UI from content data sources.

---

## 🛠️ Technology Stack

| Layer                   | Technology           | Version    | Purpose / Status                                                                        |
| :---------------------- | :------------------- | :--------- | :-------------------------------------------------------------------------------------- |
| **Framework**           | Next.js (App Router) | `16.2.11`  | Core React framework (SSR / Static export)                                              |
| **UI Library**          | React                | `19.2.4`   | Component UI rendering                                                                  |
| **Language**            | TypeScript           | `^5`       | Strict static typing (0 errors)                                                         |
| **Styling**             | Tailwind CSS         | `^4`       | Design token system & utility styling                                                   |
| **Icons**               | Lucide React         | `^1.31.0`  | UI icon set                                                                             |
| **Animations**          | Framer Motion        | `^13.1.0`  | Motion transitions & player drawers                                                     |
| **State Management**    | Zustand              | `^5.0.14`  | Audio engine & UI preferences state                                                     |
| **Data Fetching**       | TanStack React Query | `^5.101.4` | Client-side query caching                                                               |
| **Mobile Runtime**      | Capacitor            | `^8.4.2`   | Android & iOS native bridge (`@capacitor/core`, `@capacitor/android`, `@capacitor/ios`) |
| **Database SDK**        | Supabase JS          | `^2.112.3` | Database & Auth client (**NOT CONNECTED / PLANNED**)                                    |
| **ORM**                 | Drizzle ORM          | `^0.45.2`  | Database schema & query builder (**NOT CONNECTED / PLANNED**)                           |
| **Cloud Media Storage** | Cloudflare R2        | N/A        | High-performance media storage (**NOT CONFIGURED / PLANNED**)                           |

---

## 🏗️ System Architecture

```text
Web Target:
Next.js (App Router) ──► UI Components ──► Repository Layer ──► Content Provider

Audio Engine:
UI (MiniPlayer / FullPlayer) ──► Zustand Store ──► AudioEngine Singleton ──► AudioSourceResolver ──► Direct Playable Audio Stream

Mobile Target:
Next.js (Static Export `BUILD_TARGET=mobile`) ──► Capacitor Bridge ──► Android / iOS Native WebViews
```

---

## 📁 Directory Structure

```text
buddha-audio/
├── src/
│   ├── app/          # Next.js App Router routes (/settings, /profile, /design-preview)
│   ├── components/   # Reusable UI primitives (Button, Card, Badge, ProgressBar, etc.)
│   ├── features/     # Feature-oriented modules (player, books, categories, search, etc.)
│   ├── lib/          # Core utilities, AudioEngine, AudioSourceResolver, and repositories
│   ├── stores/       # Zustand state stores (useAudioStore, useLanguageStore)
│   ├── types/        # TypeScript interfaces (audio, book, category, settings)
│   └── config/       # Design system tokens and app configuration
└── docs/             # Implementation status & verification documentation
```

---

## 💻 Local Installation & Setup

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**

### 1. Clone Repository

```bash
git clone https://github.com/aatishstack/Buddha-Audio.git
cd Buddha-Audio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a local environment configuration file:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux:**

```bash
cp .env.example .env.local
```

---

## 🏃 Running Locally

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Quality & Build Commands

- `npm run lint`: Run ESLint analysis across the codebase.
- `npm run typecheck`: Perform strict TypeScript type checking without emitting files.
- `npm run format`: Format all codebase files with Prettier.
- `npm run format:check`: Validate Prettier code style compliance.
- `npm run build`: Compile Web production build (SSR/ISR).
- `npm run build:mobile`: Compile Mobile static export build (`BUILD_TARGET=mobile`).

---

## 📱 Mobile Native Support (Capacitor)

Capacitor v8.4.2 packages are installed (`@capacitor/core`, `@capacitor/android`, `@capacitor/ios`, `@capacitor/filesystem`).
The project includes a dedicated mobile static export script (`npm run build:mobile`). Native Android and iOS platform directories will be initialized in upcoming mobile deployment phases.

---

## 🔒 Environment Variables & Security

- Environment configurations are managed via `.env.example`.
- `.env.local` contains machine-specific environment settings and is ignored by Git.
- **Security Rule**: API keys, service-role secret keys, R2 tokens, and database credentials must never be committed to Git. See `SECURITY.md` for guidelines.

---

## 📜 Content Sourcing & Licensing

All Buddhist audiobooks and literature included in Buddha Audio are source-backed from verified public-domain repositories (LibriVox, Internet Archive, Wikimedia Commons).

Each catalog entry explicitly tracks:

- `source`: Source provider name (e.g. LibriVox)
- `sourceUrl`: Webpage URL of the source material
- `license`: Content license identifier (e.g. Public Domain)
- `licenseUrl`: Official license specification link
- `attribution`: Author, translator, and narrator attribution

> [!IMPORTANT]
> The MIT license of this repository applies exclusively to the software code. Third-party Buddhist texts and audio recordings remain subject to their respective individual content licenses.

---

## 🎵 Audio Architecture

Audio playback is managed by a client-side singleton `AudioEngine` (`src/lib/audio/audio-engine.ts`), isolated from React render loops.

- **State Control**: `useAudioStore` manages global audio player state, queue position, speed, and volume.
- **Source Resolution**: `AudioSourceResolver` resolves local downloaded files, CDN endpoints, or external direct audio streams.
- **Source-Only Fallback**: When external hosts restrict direct streaming, the player gracefully notifies users and provides direct links to official sources.

---

## 🌐 Multilingual Support

Buddha Audio supports 3 primary UI languages:

- **English** (en)
- **Hindi** (hi)
- **Marathi** (mr)

_Note: UI language configuration is managed separately from audio content spoken language._

---

## 👥 Contributors & Maintainers

### Aatish

Lead Architect & Developer  
GitHub: [https://github.com/aatishstack](https://github.com/aatishstack)

### Pallavi Bhagat

Full-Stack Engineer & Collaborator  
GitHub: [https://github.com/pallavibhole8](https://github.com/pallavibhole8)

---

## 🌿 Git & Collaboration Workflow

- `main`: Protected production-ready code.
- `develop`: Active integration branch.
- `feature/*`: Feature development branches.
- `fix/*`: Bugfix and verification branches.
- `chore/*`: Maintenance and documentation updates.

```text
develop ──► feature/* ──► Pull Request ──► develop ──► Release ──► main
```

---

## 🛡️ License

- **Codebase**: [MIT License](LICENSE)
- **Content**: Individual Public Domain / Creative Commons licenses per item.
