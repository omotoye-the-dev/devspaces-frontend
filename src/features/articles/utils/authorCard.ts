import type { Article } from "@/features/articles/api/articleApi";

export const DEFAULT_AUTHOR_NAME = "DevSpace Author";

/** Field names the backend has used for an author's article count. */
const ARTICLE_COUNT_KEYS = [
  "articlesCount",
  "totalArticles",
  "totalPosts",
  "postsCount",
  "postCount",
  "articleCount",
  "totalArticleCount",
  "totalPostsCount",
  "totalArticlesCount",
];

function toFiniteInt(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number.parseInt(value, 10);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

/**
 * Returns the first candidate that is (or parses as) a number. An object candidate,
 * such as a profile, is searched for an article-count field. Falls back to 0.
 */
export function getAuthorStatNumber(...candidates: unknown[]): number {
  for (const value of candidates) {
    const direct = toFiniteInt(value);
    if (direct !== null) return direct;

    if (value && typeof value === "object") {
      const obj = value as Record<string, unknown>;
      for (const key of ARTICLE_COUNT_KEYS) {
        const nested = toFiniteInt(obj[key]);
        if (nested !== null) return nested;
      }
    }
  }
  return 0;
}

/** Articles written by the author, matched by id or (when known) by name. */
export function filterArticlesByAuthor(
  articles: Article[],
  authorId: string,
  authorName?: string,
): Article[] {
  const hasRealName = Boolean(authorName && authorName !== DEFAULT_AUTHOR_NAME);
  return articles.filter(
    (art) =>
      art.authorId === authorId ||
      art.author?.id === authorId ||
      (hasRealName && (art.authorName === authorName || art.author?.name === authorName)),
  );
}

/** "Acme" → "@ Acme"; a value that already starts with "@" is kept. */
export function formatCompany(company?: string): string {
  if (!company) return "";
  return company.startsWith("@") ? company : `@ ${company}`;
}
