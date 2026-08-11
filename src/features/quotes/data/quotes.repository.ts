import { Quote } from "@/types";
import { REAL_QUOTES } from "@/lib/data/public/real-quotes";

export interface QuotesRepository {
  getQuoteOfTheDay(): Promise<Quote>;
}

export class DemoQuotesRepository implements QuotesRepository {
  async getQuoteOfTheDay(): Promise<Quote> {
    return REAL_QUOTES[0];
  }
}
