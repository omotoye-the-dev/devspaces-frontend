import type { TrendingPost } from "@/features/articles/api/articleApi";
import type { Tag } from "@/features/articles/types/tag.types";

export function filterTagsByQuery(tags: Tag[], query: string): Tag[] {
  const q = query.trim().toLowerCase();
  if (!q) return tags;
  return tags.filter((t) => t.name.toLowerCase().includes(q));
}

export function filterTrendingByQuery(posts: TrendingPost[], query: string): TrendingPost[] {
  const q = query.trim().toLowerCase();
  if (!q) return posts;
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt?.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q)),
  );
}
