import type { Article } from "@/features/articles/api/articleApi";
import type { Discussion } from "@/features/discussions/types/discussions.types";
import type { ResourceListItem } from "@/features/resources/types/resources.types";
import type { SavedTab } from "@/features/saved/types/saved.types";

/** `search` must already be trimmed and lower-cased. */
function matchesSearch(search: string, ...fields: string[]): boolean {
  return fields.some((field) => field.toLowerCase().includes(search));
}

export function filterSavedArticles(articles: Article[], search: string): Article[] {
  if (!search) return articles;
  return articles.filter((a) => matchesSearch(search, a.title, a.excerpt || ""));
}

export function filterSavedResources(
  resources: ResourceListItem[],
  search: string,
): ResourceListItem[] {
  if (!search) return resources;
  return resources.filter((r) => matchesSearch(search, r.title, r.description));
}

export function filterSavedDiscussions(discussions: Discussion[], search: string): Discussion[] {
  if (!search) return discussions;
  return discussions.filter((d) => matchesSearch(search, d.title, d.content));
}

export function isTabShowing(activeTab: SavedTab, tab: Exclude<SavedTab, "all">): boolean {
  return activeTab === "all" || activeTab === tab;
}
