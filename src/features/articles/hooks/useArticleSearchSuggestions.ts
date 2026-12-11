import { useEffect, useMemo, useState } from "react";
import { getTrendingPosts, type TrendingPost } from "@/features/articles/api/articleApi";
import { useTags } from "@/features/articles/api/tagQueries";
import {
  ARTICLE_SEARCH_DEBOUNCE_MS,
  ARTICLE_SEARCH_PAGE_SIZE,
  TAG_FETCH_LIMIT,
} from "@/features/articles/constants/article.constants";
import { filterTagsByQuery, filterTrendingByQuery } from "@/features/articles/utils/articleSearch";

/** Tag and trending-topic suggestions for the article search box, filtered by the query. */
export function useArticleSearchSuggestions(isOpen: boolean, searchQuery: string) {
  const [trendingPosts, setTrendingPosts] = useState<TrendingPost[]>([]);
  const [isTrendingLoading, setIsTrendingLoading] = useState<boolean>(true);

  const { data: tagsData, isLoading: isTagsLoading } = useTags(TAG_FETCH_LIMIT, isOpen);
  const tags = useMemo(() => tagsData ?? [], [tagsData]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      async function loadTrending(): Promise<void> {
        try {
          setIsTrendingLoading(true);
          const data = await getTrendingPosts({
            pageSize: ARTICLE_SEARCH_PAGE_SIZE,
            search: searchQuery.trim() || undefined,
          });
          if (!cancelled) setTrendingPosts(data);
        } catch {
          if (!cancelled) setTrendingPosts([]);
        } finally {
          if (!cancelled) setIsTrendingLoading(false);
        }
      }

      void loadTrending();
    }, ARTICLE_SEARCH_DEBOUNCE_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const filteredTags = useMemo(() => filterTagsByQuery(tags, searchQuery), [tags, searchQuery]);
  const filteredTrending = useMemo(
    () => filterTrendingByQuery(trendingPosts, searchQuery),
    [trendingPosts, searchQuery],
  );

  return { filteredTags, isTagsLoading, filteredTrending, isTrendingLoading };
}
