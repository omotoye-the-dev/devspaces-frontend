import { useEffect, useMemo, useState } from "react";
import { toast } from "@/shared/hooks/useToast";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { getArticleHistory } from "@/features/articles/api/articleApi";
import { getResourceHistory } from "@/features/resources/api/resources.api";
import { getDiscussionHistory } from "@/features/discussions/api/discussionApi";
import type { HistoryEntry, HistoryFilter } from "@/features/history/types/history.types";
import { HISTORY_PAGE_SIZE } from "@/features/history/constants/history.constants";
import {
  filterHistoryEntries,
  mapArticleToHistoryEntry,
  mapDiscussionToHistoryEntry,
  mapResourceToHistoryEntry,
  sortNewestFirst,
  summarizeHistory,
} from "@/features/history/utils/historyMappers";

export function useHistoryPage() {
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async (): Promise<void> => {
      try {
        setIsLoading(true);

        const [articlesResult, resourcesResult, discussionsResult] = await Promise.allSettled([
          getArticleHistory({ page: 1, pageSize: HISTORY_PAGE_SIZE }),
          getResourceHistory({ page: 1, pageSize: HISTORY_PAGE_SIZE }),
          getDiscussionHistory(),
        ]);

        const articleEntries =
          articlesResult.status === "fulfilled"
            ? articlesResult.value.data.map(mapArticleToHistoryEntry)
            : [];
        const resourceEntries =
          resourcesResult.status === "fulfilled"
            ? resourcesResult.value.data.map(mapResourceToHistoryEntry)
            : [];
        const discussionEntries =
          discussionsResult.status === "fulfilled"
            ? discussionsResult.value.map(mapDiscussionToHistoryEntry)
            : [];

        if (
          articlesResult.status === "rejected" &&
          resourcesResult.status === "rejected" &&
          discussionsResult.status === "rejected"
        ) {
          toast.error(getApiErrorMessage(articlesResult.reason, "Failed to load history"));
        }

        setEntries(sortNewestFirst([...articleEntries, ...resourceEntries, ...discussionEntries]));
      } catch (error) {
        console.error("Failed to load history entries:", error);
        setEntries([]);
      } finally {
        setIsLoading(false);
      }
    };

    void fetchHistory();
  }, []);

  const visibleEntries = useMemo(
    () => filterHistoryEntries(entries, filter, search),
    [entries, filter, search],
  );

  const summary = useMemo(() => summarizeHistory(entries), [entries]);

  return { filter, setFilter, search, setSearch, isLoading, visibleEntries, summary };
}
