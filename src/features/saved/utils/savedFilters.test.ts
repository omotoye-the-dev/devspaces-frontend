import { describe, expect, it } from "vitest";
import type { Article } from "@/features/articles/api/articleApi";
import type { Discussion } from "@/features/discussions/types/discussions.types";
import type { ResourceListItem } from "@/features/resources/types/resources.types";
import {
  filterSavedArticles,
  filterSavedDiscussions,
  filterSavedResources,
  isTabShowing,
} from "@/features/saved/utils/savedFilters";

const articles = [
  { id: "1", title: "React Hooks", excerpt: "State and effects" },
  { id: "2", title: "Rust", excerpt: undefined },
] as unknown as Article[];

const resources = [
  { id: "r1", title: "Vite guide", description: "Fast builds" },
  { id: "r2", title: "CSS", description: "Tailwind tips" },
] as unknown as ResourceListItem[];

const discussions = [
  { id: "d1", title: "Hiring", content: "Remote roles" },
  { id: "d2", title: "Help", content: "TypeScript errors" },
] as unknown as Discussion[];

describe("saved filters", () => {
  it("return the original list for an empty search", () => {
    expect(filterSavedArticles(articles, "")).toBe(articles);
    expect(filterSavedResources(resources, "")).toBe(resources);
    expect(filterSavedDiscussions(discussions, "")).toBe(discussions);
  });

  it("match articles by title or excerpt and tolerate a missing excerpt", () => {
    expect(filterSavedArticles(articles, "effects").map((a) => a.id)).toEqual(["1"]);
    expect(filterSavedArticles(articles, "rust").map((a) => a.id)).toEqual(["2"]);
  });

  it("match resources by title or description", () => {
    expect(filterSavedResources(resources, "tailwind").map((r) => r.id)).toEqual(["r2"]);
  });

  it("match discussions by title or content", () => {
    expect(filterSavedDiscussions(discussions, "typescript").map((d) => d.id)).toEqual(["d2"]);
  });
});

describe("isTabShowing", () => {
  it("shows every section on the all tab and only the matching one otherwise", () => {
    expect(isTabShowing("all", "articles")).toBe(true);
    expect(isTabShowing("articles", "articles")).toBe(true);
    expect(isTabShowing("resources", "articles")).toBe(false);
  });
});
