import { Book, ListeningItem } from "@/types";
import { REAL_BOOKS } from "@/lib/data/public/real-books";

export interface BooksRepository {
  getFeaturedBooks(): Promise<Book[]>;
  getContinueListening(): Promise<ListeningItem[]>;
  getBookById(id: string): Promise<Book | null>;
}

export class DemoBooksRepository implements BooksRepository {
  async getFeaturedBooks(): Promise<Book[]> {
    return REAL_BOOKS;
  }

  async getContinueListening(): Promise<ListeningItem[]> {
    // For new users, Continue Listening returns [] so fake listening progress is NOT fabricated.
    // Progress will only appear when user actually plays a track during their session.
    return [];
  }

  async getBookById(id: string): Promise<Book | null> {
    return REAL_BOOKS.find((b) => b.id === id) || null;
  }
}
