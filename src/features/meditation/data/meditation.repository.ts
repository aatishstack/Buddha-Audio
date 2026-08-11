import { Meditation } from "@/types";
import { REAL_MEDITATIONS } from "@/lib/data/public/real-meditations";

export interface MeditationRepository {
  getGuidedMeditations(): Promise<Meditation[]>;
}

export class DemoMeditationRepository implements MeditationRepository {
  async getGuidedMeditations(): Promise<Meditation[]> {
    return REAL_MEDITATIONS;
  }
}
