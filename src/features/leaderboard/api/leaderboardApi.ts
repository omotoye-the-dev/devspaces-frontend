import { apiClient } from "@/shared/lib/api/client";
import { ENDPOINTS } from "@/shared/lib/api/endpoints";
import type { LeaderboardApiResponse } from "@/features/leaderboard/types/leaderboard.types";

export async function getLeaderboard(): Promise<LeaderboardApiResponse> {
  const response = await apiClient.get<LeaderboardApiResponse>(ENDPOINTS.LEADERBOARD);
  return response.data;
}
