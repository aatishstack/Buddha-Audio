# Buddha Audio — Audio Playback Verification Matrix

## Overview

This document records the manual and automated browser verification findings for the production catalog of Buddha Audio.

- **Audio Subsystem**: Singleton `AudioEngine` (`src/lib/audio/audio-engine.ts`) with lazy client initialization (`ensureAudioInitialized()`).
- **State Management**: `useAudioStore` (`src/stores/useAudioStore.ts`) with narrow Zustand selectors.
- **Physical Android Test Status**: Physical Android hardware audio playback not verified (Physical device not connected to environment; layout verified responsive).
- **SoundHelix References**: **0** (All test audio references completely removed from production codebase and catalog).

---

## Production Catalog Verification Matrix

| Title                           | Source   | Actual Audio URL / Source URL                                        | HTTP Status        | MIME / Content-Type | Browser Test | MiniPlayer | FullPlayer | Seek | Result                   |
| :------------------------------ | :------- | :------------------------------------------------------------------- | :----------------- | :------------------ | :----------- | :--------- | :--------- | :--- | :----------------------- |
| **The Dhammapada**              | LibriVox | `https://librivox.org/the-dhammapada-by-f-max-muller/`               | `200 OK` (Webpage) | `text/html`         | Source-Only  | N/A        | N/A        | N/A  | **VERIFIED SOURCE-ONLY** |
| **The Life of Buddha**          | LibriVox | `https://librivox.org/the-life-of-buddha-by-andre-ferdinand-herold/` | `200 OK` (Webpage) | `text/html`         | Source-Only  | N/A        | N/A        | N/A  | **VERIFIED SOURCE-ONLY** |
| **Jataka Tales**                | LibriVox | `https://librivox.org/jataka-tales-by-ellen-c-babbitt/`              | `200 OK` (Webpage) | `text/html`         | Source-Only  | N/A        | N/A        | N/A  | **VERIFIED SOURCE-ONLY** |
| **Sermons of a Buddhist Abbot** | LibriVox | `https://librivox.org/sermons-of-a-buddhist-abbot-by-soyen-shaku/`   | `200 OK` (Webpage) | `text/html`         | Source-Only  | N/A        | N/A        | N/A  | **VERIFIED SOURCE-ONLY** |
| **Gleanings in Buddha-Fields**  | LibriVox | `https://librivox.org/gleanings-in-buddha-fields-by-lafcadio-hearn/` | `200 OK` (Webpage) | `text/html`         | Source-Only  | N/A        | N/A        | N/A  | **VERIFIED SOURCE-ONLY** |
| **The Buddhist Catechism**      | LibriVox | `https://librivox.org/the-buddhist-catechism-by-henry-steel-olcott/` | `200 OK` (Webpage) | `text/html`         | Source-Only  | N/A        | N/A        | N/A  | **VERIFIED SOURCE-ONLY** |

---

## Technical Audit Findings & Sourcing Rules

1. **Internet Archive Direct Audio Throttling & HTTP 503**:
   Direct automated/browser MP3 streaming requests to Internet Archive host nodes (`ia800302.us.archive.org`, `archive.org/download/...`) return `HTTP 503 Service Unavailable` HTML error pages or network timeouts.

2. **CORS & Direct Browser Playback Policy**:
   Direct browser `<audio>` playback requires external host servers to emit permissive CORS headers (`Access-Control-Allow-Origin: *`) or allow unauthenticated range requests (`Accept-Ranges: bytes`).

3. **Source-Only Fallback & User Experience**:
   To prevent fake playback states, zero-byte audio loops, or misleading progress indicators, catalog items without verified direct browser MP3 streams trigger a calm notification directing users to the official LibriVox source webpage.

4. **Licensing & Redistribution Compliance**:
   Third-party public-domain audio recordings are tracked individually by source URL and license metadata. Buddha Audio does not bypass hotlinking restrictions, download restricted content, or proxy third-party audio to bypass access controls.
