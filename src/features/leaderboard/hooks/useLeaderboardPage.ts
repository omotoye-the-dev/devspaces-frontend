import { useEffect, useMemo, useState } from "react";
import type {
  LeaderboardCategory,
  LeaderboardCategoryKey,
} from "@/features/leaderboard/types/leaderboard.types";
import {
  EMPTY_LEADERBOARD,
  FALLBACK_LEADERBOARD,
} from "@/features/leaderboard/constants/leaderboard.constants";
import { getLeaderboard } from "@/features/leaderboard/api/leaderboardApi";
import {
  filterLeaderboardUsers,
  resolveLeaderboardPayload,
} from "@/features/leaderboard/utils/leaderboardMappers";

export function useLeaderboardPage() {
  const [activeCategory, setActiveCategory] = useState<LeaderboardCategoryKey>("articles");
  const [search, setSearch] = useState("");
  const [apiMessage, setApiMessage] = useState<string>("");
  const [apiErrors, setApiErrors] = useState<string[]>([]);
  const [leaderboardResponse, setLeaderboardResponse] = useState<
    Record<LeaderboardCategoryKey, LeaderboardCategory>
  >({ ...EMPTY_LEADERBOARD });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchLeaderboard(): Promise<void> {
      try {
        const response = await getLeaderboard();
        if (!isMounted) return;

        setApiMessage(response.message ?? "");
        setApiErrors(Array.isArray(response.errors) ? response.errors : []);
        setLeaderboardResponse(resolveLeaderboardPayload(response.data ?? null));
      } catch {
        if (!isMounted) return;
        setApiMessage("Leaderboard data is temporarily unavailable.");
        setApiErrors(["Unable to fetch leaderboard data."]);
        setLeaderboardResponse({ ...EMPTY_LEADERBOARD });
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void fetchLeaderboard();

    return () => {
      isMounted = false;
    };
  }, []);

  const leaderboardData = useMemo(() => {
    return leaderboardResponse[activeCategory] ?? EMPTY_LEADERBOARD[activeCategory];
  }, [activeCategory, leaderboardResponse]);

  const rankedUsers = useMemo(() => {
    const source =
      leaderboardData.topContributors.length > 0
        ? leaderboardData.topContributors
        : FALLBACK_LEADERBOARD[activeCategory];
    return filterLeaderboardUsers(source, search);
  }, [activeCategory, leaderboardData, search]);

  return {
    activeCategory,
    setActiveCategory,
    search,
    setSearch,
    apiMessage,
    isLoading,
    leaderboardData,
    rankedUsers,
    topThree: rankedUsers.slice(0, 3),
    hasApiErrors: apiErrors.length > 0,
  };
}
