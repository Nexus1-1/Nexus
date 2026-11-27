import { useQuery } from "@tanstack/react-query";
import { fetchGamesFromApi } from "@/services/games";
import type { ShowcaseGame } from "@/types/game";

export function useGames() {
  return useQuery({
    queryKey: ["games"],
    queryFn: fetchGamesFromApi,
    staleTime: 60_000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}

export type UseGamesResult = {
  games: ShowcaseGame[];
  source: "api" | "fallback";
  error?: string;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
};
