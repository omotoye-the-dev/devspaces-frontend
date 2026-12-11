import type {
  LeaderboardCategory,
  LeaderboardCategoryKey,
  LeaderboardUser,
} from "@/features/leaderboard/types/leaderboard.types";
import {
  DEFAULT_DESCRIPTIONS,
  EMPTY_LEADERBOARD,
  LEADERBOARD_CATEGORY_OPTIONS,
} from "@/features/leaderboard/constants/leaderboard.constants";

export function toNumber(value: unknown, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

export function normalizeLeaderboardUser(
  raw: Record<string, unknown>,
  fallbackLabel: string,
): LeaderboardUser {
  const fullName =
    (typeof raw.fullName === "string" && raw.fullName.trim()) ||
    (typeof raw.name === "string" && raw.name.trim()) ||
    [raw.firstName, raw.lastName]
      .filter((item): item is string => typeof item === "string" && Boolean(item.trim()))
      .join(" ") ||
    (typeof raw.username === "string" && raw.username.trim()) ||
    fallbackLabel;

  const username =
    typeof raw.username === "string" && raw.username.trim()
      ? `@${raw.username.trim()}`
      : typeof raw.userName === "string" && raw.userName.trim()
        ? `@${raw.userName.trim()}`
        : "@member";

  return {
    id: String(raw.userId ?? raw.id ?? `${fullName}-${username}`),
    name: fullName,
    username,
    avatarUrl: typeof raw.avatarUrl === "string" ? raw.avatarUrl : undefined,
    role: typeof raw.role === "string" && raw.role.trim() ? raw.role : "Member",
    points: toNumber(
      raw.totalScore ?? raw.TotalScore ?? raw.points ?? raw.totalPoints ?? raw.score,
      0,
    ),
    badge: typeof raw.badge === "string" && raw.badge.trim() ? raw.badge : "Contributor",
  };
}

export function normalizeLeaderboardCategory(
  raw: unknown,
  fallbackLabel: string,
  fallbackDescription: string,
): LeaderboardCategory {
  if (!raw || typeof raw !== "object") {
    return {
      categoryName: fallbackLabel,
      description: fallbackDescription,
      topContributors: [],
    };
  }

  const data = raw as Record<string, unknown>;
  const contributorSource = Array.isArray(raw)
    ? raw
    : Array.isArray(data.topContributors)
      ? data.topContributors
      : Array.isArray(data.contributors)
        ? data.contributors
        : Array.isArray(data.items)
          ? data.items
          : [];

  return {
    categoryName:
      typeof data.categoryName === "string" && data.categoryName.trim()
        ? data.categoryName
        : fallbackLabel,
    description:
      typeof data.description === "string" && data.description.trim()
        ? data.description
        : fallbackDescription,
    topContributors: contributorSource.map((item) =>
      normalizeLeaderboardUser(
        (item && typeof item === "object" ? item : {}) as Record<string, unknown>,
        fallbackLabel,
      ),
    ),
  };
}

export function resolveLeaderboardPayload(
  data: Record<string, unknown> | null | undefined,
): Record<LeaderboardCategoryKey, LeaderboardCategory> {
  const fallback = { ...EMPTY_LEADERBOARD };

  if (!data || typeof data !== "object") {
    return fallback;
  }

  const selected: Record<LeaderboardCategoryKey, LeaderboardCategory> = { ...fallback };

  const categoryMapping: Record<LeaderboardCategoryKey, string> = {
    articles: "articlesLeaderboard",
    resources: "resourcesLeaderboard",
    discussions: "discussionsLeaderboard",
  };

  (Object.keys(categoryMapping) as LeaderboardCategoryKey[]).forEach((key) => {
    const payloadKey = categoryMapping[key];
    const rawValue = data[payloadKey];
    selected[key] = normalizeLeaderboardCategory(
      rawValue,
      LEADERBOARD_CATEGORY_OPTIONS.find((option) => option.id === key)?.label ?? key,
      DEFAULT_DESCRIPTIONS[key],
    );
  });

  if (selected.articles.topContributors.length === 0 && Array.isArray(data.articles)) {
    selected.articles = normalizeLeaderboardCategory(
      data.articles,
      "Articles",
      DEFAULT_DESCRIPTIONS.articles,
    );
  }
  if (selected.resources.topContributors.length === 0 && Array.isArray(data.resources)) {
    selected.resources = normalizeLeaderboardCategory(
      data.resources,
      "Resources",
      DEFAULT_DESCRIPTIONS.resources,
    );
  }
  if (selected.discussions.topContributors.length === 0 && Array.isArray(data.discussions)) {
    selected.discussions = normalizeLeaderboardCategory(
      data.discussions,
      "Discussions",
      DEFAULT_DESCRIPTIONS.discussions,
    );
  }

  return selected;
}

export function filterLeaderboardUsers(
  users: LeaderboardUser[],
  search: string,
): LeaderboardUser[] {
  const query = search.trim().toLowerCase();
  if (!query) return users;

  return users.filter(
    (user) =>
      user.name.toLowerCase().includes(query) ||
      user.username.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query),
  );
}
