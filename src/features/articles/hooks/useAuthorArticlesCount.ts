import { useEffect, useState } from "react";
import { getArticles, getMyPosts } from "@/features/articles/api/articleApi";
import { getUserProfileById } from "@/features/profile/api/user.api";
import { filterArticlesByAuthor, getAuthorStatNumber } from "@/features/articles/utils/authorCard";

interface UseAuthorArticlesCountOptions {
  authorId?: string;
  authorName?: string;
  isAuthor: boolean;
  /** Count already known from props; when above 0 nothing is fetched. */
  providedCount: number;
}

/**
 * Looks up how many articles an author has when the caller doesn't know:
 * first from their profile, then by counting their articles. Returns null until known.
 */
export function useAuthorArticlesCount({
  authorId,
  authorName,
  isAuthor,
  providedCount,
}: UseAuthorArticlesCountOptions): number | null {
  const [fetchedCount, setFetchedCount] = useState<number | null>(null);

  useEffect(() => {
    if (!authorId || providedCount > 0) return;

    let cancelled = false;

    async function loadArticlesCount(id: string): Promise<void> {
      try {
        const profile = await getUserProfileById(id);
        if (cancelled) return;

        const countFromProfile = getAuthorStatNumber(
          profile?.articlesCount,
          profile?.totalArticles,
          profile?.totalPosts,
          profile?.postsCount,
          profile?.postCount,
          profile?.articleCount,
        );

        if (countFromProfile > 0) {
          setFetchedCount(countFromProfile);
          return;
        }

        const allArticles = isAuthor ? await getMyPosts() : await getArticles();
        if (cancelled) return;

        if (Array.isArray(allArticles)) {
          setFetchedCount(
            isAuthor
              ? allArticles.length
              : filterArticlesByAuthor(allArticles, id, authorName).length,
          );
        }
      } catch {
        // The card falls back to the counts it was given.
      }
    }

    void loadArticlesCount(authorId);

    return () => {
      cancelled = true;
    };
  }, [authorId, authorName, isAuthor, providedCount]);

  return fetchedCount;
}
