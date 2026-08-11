export type PlaybackState = "idle" | "loading" | "playing" | "paused" | "error";

export type RepeatMode = "off" | "all" | "one";

export type SleepTimerOption = "off" | 15 | 30 | 45 | 60 | "end_of_chapter";

export type AudioSourceType = "external" | "r2" | "local";

export interface AudioSource {
  type: AudioSourceType;
  url: string;
  quality?: "standard" | "high";
}

export interface AudioChapter {
  id: string;
  title: string;
  startTime: number; // in seconds
  duration: number; // in seconds
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string; // author/teacher
  narrator?: string;
  bookId?: string;
  categoryName?: string;
  duration: number; // total track duration in seconds
  coverImageUrl?: string | null;
  sources: AudioSource[];
  chapters?: AudioChapter[];
}
