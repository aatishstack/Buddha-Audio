import { Teaching } from "@/types";
import { REAL_TEACHINGS } from "@/lib/data/public/real-teachings";

export interface TeachingsRepository {
  getRecentTeachings(): Promise<Teaching[]>;
}

export class DemoTeachingsRepository implements TeachingsRepository {
  async getRecentTeachings(): Promise<Teaching[]> {
    return REAL_TEACHINGS;
  }
}
