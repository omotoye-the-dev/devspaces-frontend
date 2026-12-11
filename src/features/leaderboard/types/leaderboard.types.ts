export type LeaderboardCategoryKey = "articles" | "resources" | "discussions";

export type LeaderboardUser = {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
  role: string;
  points: number;
  badge: string;
};

export type LeaderboardCategory = {
  categoryName: string;
  description: string;
  topContributors: LeaderboardUser[];
};

export type LeaderboardApiResponse = {
  success?: boolean;
  message?: string;
  data?: Record<string, unknown> | null;
  errors?: string[] | null;
};
