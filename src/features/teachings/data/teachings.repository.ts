import { Teaching } from "@/types";
import { DEMO_TEACHINGS } from "./demo-teachings";

export interface TeachingsRepository {
  getRecentTeachings(): Promise<Teaching[]>;
}

export class DemoTeachingsRepository implements TeachingsRepository {
  async getRecentTeachings(): Promise<Teaching[]> {
    return DEMO_TEACHINGS;
  }
}
