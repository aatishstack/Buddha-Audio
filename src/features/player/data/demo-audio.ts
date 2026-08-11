import { AudioTrack } from "@/types/audio";
import { REAL_AUDIO_TRACKS } from "@/lib/data/public/real-audio";

export const DEMO_AUDIO_TRACKS: Record<string, AudioTrack> = REAL_AUDIO_TRACKS;

export const DEFAULT_DEMO_TRACK: AudioTrack =
  REAL_AUDIO_TRACKS["the-dhammapada-muller"] ||
  Object.values(REAL_AUDIO_TRACKS)[0];
