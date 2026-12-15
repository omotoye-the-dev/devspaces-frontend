import type {
  LeaderboardCategory,
  LeaderboardCategoryKey,
  LeaderboardUser,
} from "@/features/leaderboard/types/leaderboard.types";

export const DEFAULT_DESCRIPTIONS: Record<LeaderboardCategoryKey, string> = {
  articles: "Top published authors by article likes, views, and comments engagement.",
  resources: "Top resource contributors by upvotes, downloads, and saves.",
  discussions: "Top active commenters by community participation on discussion threads.",
};

export const EMPTY_LEADERBOARD: Record<LeaderboardCategoryKey, LeaderboardCategory> = {
  articles: {
    categoryName: "Articles",
    description: DEFAULT_DESCRIPTIONS.articles,
    topContributors: [],
  },
  resources: {
    categoryName: "Resources",
    description: DEFAULT_DESCRIPTIONS.resources,
    topContributors: [],
  },
  discussions: {
    categoryName: "Discussions",
    description: DEFAULT_DESCRIPTIONS.discussions,
    topContributors: [],
  },
};

export const LEADERBOARD_CATEGORY_OPTIONS: { id: LeaderboardCategoryKey; label: string }[] = [
  { id: "articles", label: "Articles" },
  { id: "resources", label: "Resources" },
  { id: "discussions", label: "Discussions" },
];

export const FALLBACK_LEADERBOARD: Record<LeaderboardCategoryKey, LeaderboardUser[]> = {
  articles: [],
  resources: [],
  discussions: [],
};
