import { describe, expect, it } from "vitest";
import { getActiveNavItem, getNavItemRoute } from "@/shared/lib/utils/navigation";

describe("getActiveNavItem", () => {
  it("maps paths to nav items", () => {
    expect(getActiveNavItem("/")).toBe("feed");
    expect(getActiveNavItem("/articles/42")).toBe("explore");
    expect(getActiveNavItem("/saved")).toBe("bookmarks");
    expect(getActiveNavItem("/history")).toBeUndefined();
  });
});

describe("getNavItemRoute", () => {
  it("returns each item's route", () => {
    expect(getNavItemRoute("home", false)).toBe("/");
    expect(getNavItemRoute("write", true)).toBe("/articles/new");
    expect(getNavItemRoute("unknown", true)).toBeUndefined();
  });

  it("sends guests to sign in for the profile", () => {
    expect(getNavItemRoute("profile", true)).toBe("/profile");
    expect(getNavItemRoute("profile", false)).toBe("/auth/sign-in");
  });
});
