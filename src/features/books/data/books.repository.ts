import { Book, ListeningItem } from "@/types";
import { DEMO_BOOKS, DEMO_CONTINUE_LISTENING } from "./demo-books";

export interface BooksRepository {
  getFeaturedBooks(): Promise<Book[]>;
  getContinueListening(): Promise<ListeningItem[]>;
  getBookById(id: string): Promise<Book | null>;
}

export class DemoBooksRepository implements BooksRepository {
  async getFeaturedBooks(): Promise<Book[]> {
    return DEMO_BOOKS;
  }

  async getContinueListening(): Promise<ListeningItem[]> {
    return DEMO_CONTINUE_LISTENING;
  }

  async getBookById(id: string): Promise<Book | null> {
    return DEMO_BOOKS.find((b) => b.id === id) || null;
  }
}
