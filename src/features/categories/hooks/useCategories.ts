import { useState, useEffect } from "react";
import { Category } from "@/types";
import { repositories } from "@/lib/data/repository-factory";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    repositories
      .getCategoriesRepository()
      .getAllCategories()
      .then((data) => {
        if (isMounted) {
          setCategories(data);
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return { categories, isLoading };
}
