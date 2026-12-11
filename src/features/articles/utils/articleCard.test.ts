import { describe, expect, it } from "vitest";
import {
  getArticleStatusLabel,
  getReadingDifficulty,
  isTagSelected,
  readLivePostCounts,
} from "@/features/articles/utils/articleCard";

describe("getArticleStatusLabel", () => {
  it("accepts names, numeric strings and numbers", () => {
    expect(getArticleStatusLabel(" Published ")).toBe("published");
    expect(getArticleStatusLabel("0")).toBe("draft");
    expect(getArticleStatusLabel(1)).toBe("published");
    expect(getArticleStatusLabel("archived")).toBeNull();
    expect(getArticleStatusLabel(undefined)).toBeNull();
  });
});

describe("getReadingDifficulty", () => {
  it("maps reading time to 1–4 dots", () => {
    expect(getReadingDifficulty(3)).toBe(1);
    expect(getReadingDifficulty(6)).toBe(2);
    expect(getReadingDifficulty(10)).toBe(3);
    expect(getReadingDifficulty(11)).toBe(4);
  });
});

describe("isTagSelected", () => {
  it("matches case-insensitively and never for 'All'", () => {
    expect(isTagSelected("React", " react ")).toBe(true);
    expect(isTagSelected("All", "all")).toBe(false);
    expect(isTagSelected("React", undefined)).toBe(false);
  });
});

describe("readLivePostCounts", () => {
  it("reads whichever field names the update uses", () => {
    expect(readLivePostCounts({ likeCount: 3, commentsCount: 2 })).toEqual({
      likes: 3,
      comments: 2,
    });
    expect(readLivePostCounts({ likes: "3" })).toEqual({ likes: null, comments: null });
    expect(readLivePostCounts(null)).toEqual({ likes: null, comments: null });
  });
});
