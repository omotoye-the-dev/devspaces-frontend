export type HistoryFilter = "all" | "article" | "resource" | "discussion";

export type HistoryEntry = {
  id: string;
  type: Exclude<HistoryFilter, "all">;
  title: string;
  description: string;
  category: string;
  author: string;
  createdAt: string;
  timeLabel: string;
  route: string;
  accent: string;
};
