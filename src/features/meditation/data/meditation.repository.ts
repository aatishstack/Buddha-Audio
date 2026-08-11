import { Meditation } from "@/types";
import { DEMO_MEDITATIONS } from "./demo-meditations";

export interface MeditationRepository {
  getGuidedMeditations(): Promise<Meditation[]>;
}

export class DemoMeditationRepository implements MeditationRepository {
  async getGuidedMeditations(): Promise<Meditation[]> {
    return DEMO_MEDITATIONS;
  }
}
