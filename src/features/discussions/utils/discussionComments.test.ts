import { describe, expect, it } from "vitest";
import {
  getDiscussionShareUrl,
  sortNewestFirst,
} from "@/features/discussions/utils/discussionComments";

describe("sortNewestFirst", () => {
  it("orders by createdAt, newest first, without changing the input", () => {
    const items = [
      { id: "a", createdAt: "2026-01-01" },
      { id: "b", createdAt: "2026-03-01" },
    ];
    expect(sortNewestFirst(items).map((i) => i.id)).toEqual(["b", "a"]);
    expect(items[0]?.id).toBe("a");
  });
});

describe("getDiscussionShareUrl", () => {
  it("links to the discussion anchor", () => {
    expect(getDiscussionShareUrl("https://x.dev", "42")).toBe("https://x.dev/discussions#42");
  });
});
