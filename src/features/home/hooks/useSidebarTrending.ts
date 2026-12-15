import { useQuery } from "@tanstack/react-query";
import type { TrendingDiscussion } from "@/features/articles/types/article.types";
import { getDiscussions } from "@/features/discussions/api/discussionApi";
import { queryKeys } from "@/shared/lib/queryKeys";
import { SIDEBAR_TRENDING_LIMIT } from "@/features/home/constants/home.constants";
import { AVATAR_ACCENT_CLASSES } from "@/shared/lib/constants/colors";

/** Top discussions for the sidebar widget (signed-in users only). */
export function useSidebarTrending(isAuthenticated: boolean) {
  const { data: trendingSidebarItems = [], isLoading: isSidebarLoading } = useQuery({
    queryKey: queryKeys.discussions.sidebarTrending(),
    enabled: isAuthenticated,
    queryFn: async (): Promise<TrendingDiscussion[]> => {
      try {
        const data = await getDiscussions({ page: 1, pageSize: SIDEBAR_TRENDING_LIMIT });
        const mapped: TrendingDiscussion[] = data
          .slice(0, SIDEBAR_TRENDING_LIMIT)
          .map((item, i) => {
            const author = item.author?.name || item.author?.username || "Author";

            return {
              id: item.id,
              title: item.title,
              author,
              username: item.author?.username,
              avatarUrl: item.author?.avatarUrl,
              timeAgo: item.createdAt
                ? new Date(item.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                : "Recently",
              replies: item.commentsCount ?? 0,
              avatarColor: AVATAR_ACCENT_CLASSES[i % AVATAR_ACCENT_CLASSES.length],
            };
          });

        return mapped;
      } catch {
        return [];
      }
    },
  });

  return { trendingSidebarItems, isSidebarLoading };
}
