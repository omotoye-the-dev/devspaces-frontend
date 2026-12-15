import type { Article } from "@/features/articles/api/articleApi";
import type { ResourceListItem } from "@/features/resources/types/resources.types";
import type { Discussion } from "@/features/discussions/types/discussions.types";
import type { HistoryEntry, HistoryFilter } from "@/features/history/types/history.types";
import { HISTORY_ACCENT_CLASSES } from "@/shared/lib/constants/colors";
import { HISTORY_EXCERPT_LENGTH } from "@/features/history/constants/history.constants";

const NO_DESCRIPTION = "No description available.";
const DEFAULT_AUTHOR = "DevSpace member";
const DEFAULT_CATEGORY = "General";

export function formatRelativeTime(value?: string | null, now: number = Date.now()): string {
  if (!value) {
    return "Recently";
  }

  const diffMs = now - new Date(value).getTime();
  const minutes = Math.max(0, Math.floor(diffMs / 60000));

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;

  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function accentFor(index: number): string {
  return HISTORY_ACCENT_CLASSES[index % HISTORY_ACCENT_CLASSES.length];
}

export function mapArticleToHistoryEntry(article: Article, index: number): HistoryEntry {
  const description =
    article.excerpt ||
    article.content
      ?.replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim() ||
    NO_DESCRIPTION;

  return {
    id: article.id,
    type: "article",
    title: article.title,
    description,
    category: article.tags?.[0] || DEFAULT_CATEGORY,
    author:
      article.author?.name ||
      article.author?.userName ||
      article.author?.username ||
      DEFAULT_AUTHOR,
    createdAt: article.createdAt,
    timeLabel: formatRelativeTime(article.createdAt),
    route: `/articles/${article.id}`,
    accent: accentFor(index),
  };
}

export function mapResourceToHistoryEntry(resource: ResourceListItem, index: number): HistoryEntry {
  return {
    id: resource.id,
    type: "resource",
    title: resource.title,
    description: resource.description || NO_DESCRIPTION,
    category: resource.category || DEFAULT_CATEGORY,
    author: resource.uploader?.name || resource.uploader?.username || DEFAULT_AUTHOR,
    createdAt: resource.createdAt,
    timeLabel: formatRelativeTime(resource.createdAt),
    route: `/resources/${resource.id}`,
    accent: accentFor(index),
  };
}

export function mapDiscussionToHistoryEntry(discussion: Discussion, index: number): HistoryEntry {
  const description = discussion.content?.trim()
    ? discussion.content.length > HISTORY_EXCERPT_LENGTH
      ? `${discussion.content.slice(0, HISTORY_EXCERPT_LENGTH).trim()}...`
      : discussion.content
    : NO_DESCRIPTION;

  return {
    id: discussion.id,
    type: "discussion",
    title: discussion.title,
    description,
    category: discussion.tags?.[0] || DEFAULT_CATEGORY,
    author: discussion.author?.name || discussion.author?.username || DEFAULT_AUTHOR,
    createdAt: discussion.createdAt,
    timeLabel: formatRelativeTime(discussion.createdAt),
    route: "/discussions",
    accent: accentFor(index),
  };
}

export function sortNewestFirst(entries: HistoryEntry[]): HistoryEntry[] {
  return [...entries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function filterHistoryEntries(
  entries: HistoryEntry[],
  filter: HistoryFilter,
  search: string,
): HistoryEntry[] {
  const normalizedQuery = search.trim().toLowerCase();

  return entries.filter((entry) => {
    const matchesType = filter === "all" || entry.type === filter;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      entry.title.toLowerCase().includes(normalizedQuery) ||
      entry.description.toLowerCase().includes(normalizedQuery) ||
      entry.author.toLowerCase().includes(normalizedQuery) ||
      entry.category.toLowerCase().includes(normalizedQuery);

    return matchesType && matchesQuery;
  });
}

export type HistorySummary = {
  total: number;
  articles: number;
  resources: number;
  discussions: number;
};

export function summarizeHistory(entries: HistoryEntry[]): HistorySummary {
  return {
    total: entries.length,
    articles: entries.filter((entry) => entry.type === "article").length,
    resources: entries.filter((entry) => entry.type === "resource").length,
    discussions: entries.filter((entry) => entry.type === "discussion").length,
  };
}
