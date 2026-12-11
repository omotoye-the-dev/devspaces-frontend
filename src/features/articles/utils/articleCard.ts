export type ArticleStatusInput = "draft" | "published" | 0 | 1 | string | number;
export type ArticleStatusLabel = "published" | "draft";

export function getArticleStatusLabel(status?: ArticleStatusInput): ArticleStatusLabel | null {
  if (typeof status === "string") {
    const normalized = status.trim().toLowerCase();
    if (normalized === "published" || normalized === "1") return "published";
    if (normalized === "draft" || normalized === "0") return "draft";
  }
  if (status === 1) return "published";
  if (status === 0) return "draft";
  return null;
}

/** 1–4 dots based on reading time in minutes. */
export function getReadingDifficulty(readingTime = 0): number {
  return readingTime <= 3 ? 1 : readingTime <= 6 ? 2 : readingTime <= 10 ? 3 : 4;
}

/** "All" never highlights a tag. */
export function isTagSelected(tag: string, selectedTag?: string): boolean {
  if (!selectedTag) return false;
  const selected = selectedTag.trim().toLowerCase();
  return selected !== "all" && tag.trim().toLowerCase() === selected;
}

function firstNumber(...values: unknown[]): number | null {
  for (const value of values) {
    if (typeof value === "number") return value;
  }
  return null;
}

/** Reads like/comment counts from a live post update, whichever field names it uses. */
export function readLivePostCounts(data: unknown): {
  likes: number | null;
  comments: number | null;
} {
  if (!data || typeof data !== "object") return { likes: null, comments: null };
  const d = data as Record<string, unknown>;
  return {
    likes: firstNumber(d.likesCount, d.likes, d.likeCount),
    comments: firstNumber(d.commentCount, d.commentsCount, d.comments),
  };
}

export function formatCardDate(createdAt: string): string {
  return new Date(createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Clicks and key presses on these elements inside a card must not open the article. */
export const CARD_INTERACTIVE_SELECTOR = "button, a, input, textarea, select";
