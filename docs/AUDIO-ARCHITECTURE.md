# Buddha Audio — Audio Architecture Specification

## 1. Source-First Audio Vision

Buddha Audio operates on a **Source-First Audio Architecture**. We treat media streams as abstracted resources that can reside anywhere on the internet (external direct HTTP URLs, public domain repositories, Internet Archive) or on self-hosted Cloudflare R2 storage.

The Audio Engine does NOT care where the audio file originates; it resolves stream endpoints dynamically through an `AudioSourceResolver`.

---

## 2. Audio Resolver Flow Diagram

```mermaid
sequenceDiagram
    participant UI as Global Audio Player UI
    participant Store as Zustand Audio Store
    participant Resolver as AudioSourceResolver Service
    participant External as External CDN / Archive.org
    participant R2 as Cloudflare R2 Bucket

    UI->>Store: playChapter(chapterId)
    Store->>Resolver: resolveAudioSource(chapterId)
    Resolver->>Resolver: Fetch sources ordered by priority & status

    alt Primary Source Available (External HTTP)
        Resolver-->>Store: Returns primary AudioSource (External URL)
        Store->>External: Stream audio via standard HTML5 Audio / HLS
    else External Source Fails / Offline
        Store->>Resolver: reportStreamFailure(sourceId)
        Resolver-->>Store: Returns fallback AudioSource (R2 URL)
        Store->>R2: Stream audio via Fallback URL
    end

    Store->>UI: Update state: playing, track metadata, buffered %
```

---

## 3. Audio Source Metadata Schema

Every chapter can possess multiple `AudioSource` records:

```typescript
export interface AudioSource {
  id: string;
  chapterId: string;
  provider:
    "external_direct" | "cloudflare_r2" | "archive_org" | "suttacentral";
  url: string;
  fallbackUrl?: string;
  fileFormat: "mp3" | "aac" | "ogg" | "m4a";
  bitrateKbps: number;
  fileSizeBytes?: number;
  license: {
    code: string;
    allowStreaming: boolean;
    allowDownload: boolean;
    attributionRequired: boolean;
    attributionText?: string;
  };
  isPrimary: boolean;
}
```

---

## 4. Key Engine Capabilities

### Playback Control

- **State**: Idle, Loading, Playing, Paused, Seeking, Ended, Error.
- **Seeking & Rewind**: Seek bar, +15s jump, -15s jump.
- **Variable Playback Speed**: 0.75x, 1.0x, 1.25x, 1.5x, 1.75x, 2.0x without pitch distortion (using HTMLMediaElement `preservesPitch`).
- **Sleep Timer**: Off, 15m, 30m, 45m, 60m, End of Chapter.
- **MediaSession API**: Syncs metadata (Title, Artist, Album Art) with OS lock screen and bluetooth headsets on iOS, Android, and Desktop Chrome.

---

## 5. Offline Download Architecture

- **Web / PWA**: Audio blobs stored in browser IndexedDB via standard `CacheStorage` / custom `idb-keyval` chunks. Downloads restricted if `allowDownload === false`.
- **Capacitor Android / iOS**: Native binary files stored in application document directory using `@capacitor/filesystem`. Audio stream served locally via Capacitor webserver or standard file URL.
