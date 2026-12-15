import { describe, expect, it } from "vitest";
import type { TrendingPost } from "@/features/articles/api/articleApi";
import type { Tag } from "@/features/articles/types/tag.types";
import { filterTagsByQuery, filterTrendingByQuery } from "@/features/articles/utils/articleSearch";

describe("filterTagsByQuery", () => {
  const tags = [{ name: "React" }, { name: "Rust" }] as Tag[];

  it("returns every tag for a blank query and matches case-insensitively", () => {
    expect(filterTagsByQuery(tags, " ")).toBe(tags);
    expect(filterTagsByQuery(tags, "RUS").map((t) => t.name)).toEqual(["Rust"]);
  });
});

describe("filterTrendingByQuery", () => {
  const posts = [
    { id: "1", title: "Hooks", excerpt: "state" },
    { id: "2", title: "Cargo", tags: ["rust"] },
  ] as TrendingPost[];

  it("matches title, excerpt or tags", () => {
    expect(filterTrendingByQuery(posts, "state").map((p) => p.id)).toEqual(["1"]);
    expect(filterTrendingByQuery(posts, "Rust").map((p) => p.id)).toEqual(["2"]);
  });
});
