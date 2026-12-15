import type { HistoryFilter } from "@/features/history/types/history.types";

export const HISTORY_PAGE_SIZE = 20;
export const HISTORY_EXCERPT_LENGTH = 200;

export const HISTORY_FILTERS: { id: HistoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "article", label: "Articles" },
  { id: "resource", label: "Resources" },
  { id: "discussion", label: "Discussions" },
];
