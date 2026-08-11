import { useState, useEffect } from "react";
import { Book, ListeningItem } from "@/types";
import { repositories } from "@/lib/data/repository-factory";

export function useFeaturedBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    repositories
      .getBooksRepository()
      .getFeaturedBooks()
      .then((data) => {
        if (isMounted) {
          setBooks(data);
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return { books, isLoading };
}

export function useContinueListening() {
  const [items, setItems] = useState<ListeningItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    repositories
      .getBooksRepository()
      .getContinueListening()
      .then((data) => {
        if (isMounted) {
          setItems(data);
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return { items, isLoading };
}
