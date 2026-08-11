import { CURRENT_DATA_SOURCE } from "./data-source";
import {
  BooksRepository,
  DemoBooksRepository,
} from "@/features/books/data/books.repository";
import {
  CategoriesRepository,
  DemoCategoriesRepository,
} from "@/features/categories/data/categories.repository";
import {
  TeachingsRepository,
  DemoTeachingsRepository,
} from "@/features/teachings/data/teachings.repository";
import {
  MeditationRepository,
  DemoMeditationRepository,
} from "@/features/meditation/data/meditation.repository";
import {
  QuotesRepository,
  DemoQuotesRepository,
} from "@/features/quotes/data/quotes.repository";

class RepositoryFactory {
  private booksRepository: BooksRepository;
  private categoriesRepository: CategoriesRepository;
  private teachingsRepository: TeachingsRepository;
  private meditationRepository: MeditationRepository;
  private quotesRepository: QuotesRepository;

  constructor() {
    if (CURRENT_DATA_SOURCE === "demo") {
      this.booksRepository = new DemoBooksRepository();
      this.categoriesRepository = new DemoCategoriesRepository();
      this.teachingsRepository = new DemoTeachingsRepository();
      this.meditationRepository = new DemoMeditationRepository();
      this.quotesRepository = new DemoQuotesRepository();
    } else {
      // Future Supabase Repository binding will be added here
      this.booksRepository = new DemoBooksRepository();
      this.categoriesRepository = new DemoCategoriesRepository();
      this.teachingsRepository = new DemoTeachingsRepository();
      this.meditationRepository = new DemoMeditationRepository();
      this.quotesRepository = new DemoQuotesRepository();
    }
  }

  getBooksRepository(): BooksRepository {
    return this.booksRepository;
  }

  getCategoriesRepository(): CategoriesRepository {
    return this.categoriesRepository;
  }

  getTeachingsRepository(): TeachingsRepository {
    return this.teachingsRepository;
  }

  getMeditationRepository(): MeditationRepository {
    return this.meditationRepository;
  }

  getQuotesRepository(): QuotesRepository {
    return this.quotesRepository;
  }
}

export const repositories = new RepositoryFactory();
