import { Quote } from "@/types";

export interface QuotesRepository {
  getQuoteOfTheDay(): Promise<Quote>;
}

export const DEMO_QUOTE_OF_THE_DAY: Quote = {
  id: "dhammapada-verse-1",
  text: "Mind precedes all mental states. Mind is their chief; they are all mind-made. If with a pure mind a person speaks or acts, happiness follows him like his never-departing shadow.",
  author: "The Buddha",
  source: "The Dhammapada (Yamaka Vagga, Verse 1)",
  verseNumber: "Verse 1",
};

export class DemoQuotesRepository implements QuotesRepository {
  async getQuoteOfTheDay(): Promise<Quote> {
    return DEMO_QUOTE_OF_THE_DAY;
  }
}
