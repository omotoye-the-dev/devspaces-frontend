import { describe, expect, it } from "vitest";
import {
  buildPublishChecklist,
  countWords,
  getReadingTimeMinutes,
  slugify,
  validateCoverImage,
} from "@/features/articles/utils/articleEditor";

describe("slugify", () => {
  it("lower-cases, drops punctuation and joins words with dashes", () => {
    expect(slugify("  Hello, World! 2026 ")).toBe("hello-world-2026");
  });
});

describe("countWords / getReadingTimeMinutes", () => {
  it("counts words and rounds reading time up", () => {
    expect(countWords("  ")).toBe(0);
    expect(countWords("one two\nthree")).toBe(3);
    expect(getReadingTimeMinutes(0)).toBe(0);
    expect(getReadingTimeMinutes(201)).toBe(2);
  });
});

describe("buildPublishChecklist", () => {
  it("marks each requirement", () => {
    const list = buildPublishChecklist({
      title: "Hi",
      tagCount: 1,
      coverImage: "a.png",
      characterCount: 300,
    });
    expect(list.map((item) => item.isMet)).toEqual([false, true, true, true]);
    expect(list[3]?.label).toBe("Write at least 300 characters");
  });
});

describe("validateCoverImage", () => {
  it("rejects non-images and files over the limit", () => {
    expect(validateCoverImage({ type: "text/plain", size: 1 })).toMatch(/valid image/);
    expect(validateCoverImage({ type: "image/png", size: 11 * 1024 * 1024 })).toBe(
      "Image size must be less than 10MB",
    );
    expect(validateCoverImage({ type: "image/png", size: 1024 })).toBeNull();
  });
});
