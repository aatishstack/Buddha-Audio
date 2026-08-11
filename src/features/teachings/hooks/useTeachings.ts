import { useState, useEffect } from "react";
import { Teaching } from "@/types";
import { repositories } from "@/lib/data/repository-factory";

export function useRecentTeachings() {
  const [teachings, setTeachings] = useState<Teaching[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    repositories
      .getTeachingsRepository()
      .getRecentTeachings()
      .then((data) => {
        if (isMounted) {
          setTeachings(data);
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return { teachings, isLoading };
}
