import { describe, expect, it } from "vitest";
import {
  filterLeaderboardUsers,
  normalizeLeaderboardCategory,
  normalizeLeaderboardUser,
  resolveLeaderboardPayload,
  toNumber,
} from "@/features/leaderboard/utils/leaderboardMappers";
import { DEFAULT_DESCRIPTIONS } from "@/features/leaderboard/constants/leaderboard.constants";

describe("toNumber", () => {
  it("accepts finite numbers and numeric strings", () => {
    expect(toNumber(12)).toBe(12);
    expect(toNumber("7.5")).toBe(7.5);
  });

  it("falls back for anything else", () => {
    expect(toNumber("abc", 3)).toBe(3);
    expect(toNumber(Number.NaN)).toBe(0);
    expect(toNumber(undefined)).toBe(0);
  });
});

describe("normalizeLeaderboardUser", () => {
  it("builds a name from first and last name and prefixes the username", () => {
    const user = normalizeLeaderboardUser(
      { userId: 5, firstName: "Ada", lastName: "Lovelace", userName: "ada", totalScore: "42" },
      "Articles",
    );
    expect(user).toEqual({
      id: "5",
      name: "Ada Lovelace",
      username: "@ada",
      avatarUrl: undefined,
      role: "Member",
      points: 42,
      badge: "Contributor",
    });
  });

  it("uses the fallback label when no name is present", () => {
    const user = normalizeLeaderboardUser({}, "Resources");
    expect(user.name).toBe("Resources");
    expect(user.username).toBe("@member");
    expect(user.id).toBe("Resources-@member");
  });
});

describe("normalizeLeaderboardCategory", () => {
  it("returns an empty category for non-object input", () => {
    expect(normalizeLeaderboardCategory(null, "Articles", "desc")).toEqual({
      categoryName: "Articles",
      description: "desc",
      topContributors: [],
    });
  });

  it("reads contributors from the contributors key", () => {
    const category = normalizeLeaderboardCategory(
      { contributors: [{ name: "Bo" }] },
      "Articles",
      "desc",
    );
    expect(category.topContributors.map((u) => u.name)).toEqual(["Bo"]);
  });
});

describe("resolveLeaderboardPayload", () => {
  it("returns empty categories when there is no data", () => {
    const result = resolveLeaderboardPayload(null);
    expect(result.articles.topContributors).toEqual([]);
    expect(result.resources.description).toBe(DEFAULT_DESCRIPTIONS.resources);
  });

  it("maps the *Leaderboard keys", () => {
    const result = resolveLeaderboardPayload({
      articlesLeaderboard: { categoryName: "Top writers", topContributors: [{ name: "Cy" }] },
    });
    expect(result.articles.categoryName).toBe("Top writers");
    expect(result.articles.topContributors[0]?.name).toBe("Cy");
    expect(result.discussions.topContributors).toEqual([]);
  });

  it("falls back to the plain category arrays", () => {
    const result = resolveLeaderboardPayload({ discussions: [{ name: "Di" }] });
    expect(result.discussions.categoryName).toBe("Discussions");
    expect(result.discussions.topContributors.map((u) => u.name)).toEqual(["Di"]);
  });
});

describe("filterLeaderboardUsers", () => {
  const users = [
    normalizeLeaderboardUser({ name: "Ada", username: "ada", role: "Writer" }, "x"),
    normalizeLeaderboardUser({ name: "Bo", username: "bo", role: "Editor" }, "x"),
  ];

  it("returns every user for a blank query", () => {
    expect(filterLeaderboardUsers(users, "  ")).toBe(users);
  });

  it("matches name, username or role case-insensitively", () => {
    expect(filterLeaderboardUsers(users, "EDIT").map((u) => u.name)).toEqual(["Bo"]);
    expect(filterLeaderboardUsers(users, "@ada").map((u) => u.name)).toEqual(["Ada"]);
  });
});
