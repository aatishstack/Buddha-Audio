import { useState, useEffect } from "react";
import { Meditation } from "@/types";
import { repositories } from "@/lib/data/repository-factory";

export function useGuidedMeditations() {
  const [meditations, setMeditations] = useState<Meditation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    repositories
      .getMeditationRepository()
      .getGuidedMeditations()
      .then((data) => {
        if (isMounted) {
          setMeditations(data);
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return { meditations, isLoading };
}
