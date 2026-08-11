import { useState, useEffect } from "react";
import { Quote } from "@/types";
import { repositories } from "@/lib/data/repository-factory";

export function useQuoteOfTheDay() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    repositories
      .getQuotesRepository()
      .getQuoteOfTheDay()
      .then((data) => {
        if (isMounted) {
          setQuote(data);
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return { quote, isLoading };
}
