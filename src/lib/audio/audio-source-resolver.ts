import { AudioTrack } from "@/types/audio";

export class AudioSourceResolver {
  /**
   * Resolves the primary playable audio URL from an AudioTrack.
   * Priority: local downloaded file -> r2/cdn -> external direct url.
   */
  static resolveUrl(track: AudioTrack): string | null {
    if (!track || !track.sources || track.sources.length === 0) {
      return null;
    }

    // 1. Try local downloaded file
    const localSource = track.sources.find(
      (s) => s.type === "local" && Boolean(s.url),
    );
    if (localSource) return localSource.url;

    // 2. Try Cloudflare R2 / CDN source
    const r2Source = track.sources.find(
      (s) => s.type === "r2" && Boolean(s.url),
    );
    if (r2Source) return r2Source.url;

    // 3. Fallback to external direct URL
    const externalSource = track.sources.find(
      (s) => s.type === "external" && Boolean(s.url),
    );
    if (externalSource) return externalSource.url;

    // Default to first available source
    return track.sources[0]?.url || null;
  }
}
