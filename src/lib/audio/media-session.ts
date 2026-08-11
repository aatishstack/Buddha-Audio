import { AudioTrack } from "@/types/audio";

export interface MediaSessionHandlers {
  onPlay?: () => void;
  onPause?: () => void;
  onSeekBackward?: () => void;
  onSeekForward?: () => void;
  onPreviousTrack?: () => void;
  onNextTrack?: () => void;
  onSeekTo?: (details: MediaSessionActionDetails) => void;
}

export class MediaSessionManager {
  static isSupported(): boolean {
    return typeof window !== "undefined" && "mediaSession" in navigator;
  }

  static updateMetadata(track: AudioTrack | null): void {
    if (!this.isSupported() || !track) return;

    try {
      const artwork = track.coverImageUrl
        ? [
            { src: track.coverImageUrl, sizes: "96x96", type: "image/png" },
            { src: track.coverImageUrl, sizes: "128x128", type: "image/png" },
            { src: track.coverImageUrl, sizes: "192x192", type: "image/png" },
            { src: track.coverImageUrl, sizes: "512x512", type: "image/png" },
          ]
        : [];

      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist || "Buddha Audio",
        album: track.categoryName || "Dhamma Teachings",
        artwork,
      });
    } catch {
      // Ignore browsers with strict MediaMetadata constructor constraints
    }
  }

  static setActionHandlers(handlers: MediaSessionHandlers): void {
    if (!this.isSupported()) return;

    const actionPairs: [MediaSessionAction, (() => void) | undefined][] = [
      ["play", handlers.onPlay],
      ["pause", handlers.onPause],
      ["seekbackward", handlers.onSeekBackward],
      ["seekforward", handlers.onSeekForward],
      ["previoustrack", handlers.onPreviousTrack],
      ["nexttrack", handlers.onNextTrack],
    ];

    actionPairs.forEach(([action, handler]) => {
      try {
        if (handler) {
          navigator.mediaSession.setActionHandler(action, handler);
        } else {
          navigator.mediaSession.setActionHandler(action, null);
        }
      } catch {
        // Safe fallback for unsupported media actions in older browsers
      }
    });
  }

  static updatePositionState(
    currentTime: number,
    duration: number,
    playbackRate = 1.0,
  ): void {
    if (!this.isSupported() || !("setPositionState" in navigator.mediaSession))
      return;

    try {
      if (duration > 0 && !isNaN(currentTime) && !isNaN(duration)) {
        navigator.mediaSession.setPositionState({
          duration,
          playbackRate,
          position: Math.min(currentTime, duration),
        });
      }
    } catch {
      // Ignore positioning state errors
    }
  }
}
