import { describe, expect, it } from "vitest";
import type { UserProfile } from "@/features/profile/types/profile.types";
import {
  formatProfileName,
  getFollowersStat,
  getProfileLinks,
  getResourcesStat,
  getStatNumber,
  isOwnProfileRoute,
} from "@/features/profile/utils/profileHelpers";

describe("isOwnProfileRoute", () => {
  const viewer = { id: "u1", userName: "Ada", username: "ada" };

  it("treats a missing id or 'me' as the signed-in user", () => {
    expect(isOwnProfileRoute(undefined, viewer)).toBe(true);
    expect(isOwnProfileRoute("me", null)).toBe(true);
  });

  it("matches the viewer's id or either username field", () => {
    expect(isOwnProfileRoute("u1", viewer)).toBe(true);
    expect(isOwnProfileRoute("Ada", viewer)).toBe(true);
    expect(isOwnProfileRoute("someone", viewer)).toBe(false);
  });
});

describe("profile stats", () => {
  it("reads the first numeric field the backend sent", () => {
    expect(getStatNumber(undefined, "", "12", 4)).toBe(12);
    expect(getFollowersStat({ followerCount: 3 } as UserProfile)).toBe(3);
    expect(getResourcesStat({ totalResourceCount: "7" } as unknown as UserProfile)).toBe(7);
    expect(getFollowersStat(null)).toBe(0);
  });
});

describe("formatProfileName", () => {
  it("prefers first and last name, then other name fields, then the fallback", () => {
    expect(formatProfileName({ firstName: "Ada", lastName: "L" } as UserProfile)).toBe("Ada L");
    expect(formatProfileName({ Username: "ada" } as unknown as UserProfile)).toBe("ada");
    expect(formatProfileName(null, "Guest")).toBe("Guest");
  });
});

describe("getProfileLinks", () => {
  it("reads nested and top-level links in either casing", () => {
    const links = getProfileLinks({
      SocialLinks: { GithubUrl: "https://github.com/ada" },
      website: "https://ada.dev",
    } as unknown as UserProfile);
    expect(links.githubUrl).toBe("https://github.com/ada");
    expect(links.websiteUrl).toBe("https://ada.dev");
  });
});
