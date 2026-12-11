import { describe, expect, it } from "vitest";
import type { Article } from "@/features/articles/api/articleApi";
import {
  filterArticlesByAuthor,
  formatCompany,
  getAuthorStatNumber,
} from "@/features/articles/utils/authorCard";

describe("getAuthorStatNumber", () => {
  it("returns the first number or numeric string", () => {
    expect(getAuthorStatNumber(undefined, "", "7", 3)).toBe(7);
    expect(getAuthorStatNumber(Number.NaN, 2)).toBe(2);
    expect(getAuthorStatNumber()).toBe(0);
  });

  it("looks inside an object for an article-count field", () => {
    expect(getAuthorStatNumber({ totalPostsCount: "12" })).toBe(12);
  });
});

describe("filterArticlesByAuthor", () => {
  const articles = [
    { id: "1", authorId: "u1" },
    { id: "2", author: { id: "u2", name: "Ada" } },
    { id: "3", authorName: "Ada" },
  ] as unknown as Article[];

  it("matches by id, or by name when the name is real", () => {
    expect(filterArticlesByAuthor(articles, "u1").map((a) => a.id)).toEqual(["1"]);
    expect(filterArticlesByAuthor(articles, "x", "Ada").map((a) => a.id)).toEqual(["2", "3"]);
    expect(filterArticlesByAuthor(articles, "x", "DevSpace Author")).toEqual([]);
  });
});

describe("formatCompany", () => {
  it("prefixes with @ once", () => {
    expect(formatCompany("Acme")).toBe("@ Acme");
    expect(formatCompany("@acme")).toBe("@acme");
    expect(formatCompany(undefined)).toBe("");
  });
});
