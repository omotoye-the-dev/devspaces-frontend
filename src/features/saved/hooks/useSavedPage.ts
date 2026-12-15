import { useCallback, useEffect, useMemo, useState } from "react";
import { getSavedArticles, saveArticle, type Article } from "@/features/articles/api/articleApi";
import { getSavedResources, saveResource } from "@/features/resources/api/resources.api";
import {
  getSavedDiscussions,
  getDiscussionById,
  likeDiscussion,
  saveDiscussion,
  deleteDiscussion,
  deleteDiscussionReply,
  createDiscussionReply,
  voteDiscussionReply,
} from "@/features/discussions/api/discussionApi";
import type { Discussion, DiscussionCounts } from "@/features/discussions/types/discussions.types";
import type { ResourceListItem, ResourceCounts } from "@/features/resources/types/resources.types";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { toast } from "@/shared/hooks/useToast";
import { useAuthStore } from "@/store";
import { useLiveHub } from "@/shared/hooks/useLiveHub";
import type { SavedTab } from "@/features/saved/types/saved.types";
import {
  filterSavedArticles,
  filterSavedDiscussions,
  filterSavedResources,
  isTabShowing,
} from "@/features/saved/utils/savedFilters";

export function useSavedPage() {
  const currentUserId = useAuthStore((state) => state.user?.id);
  const [activeTab, setActiveTab] = useState<SavedTab>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [articles, setArticles] = useState<Article[]>([]);
  const [resources, setResources] = useState<ResourceListItem[]>([]);
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadSavedItems(): Promise<void> {
      setIsLoading(true);
      setError(null);
      try {
        const [articlesRes, resourcesRes, discussionsRes] = await Promise.allSettled([
          getSavedArticles(),
          getSavedResources(),
          getSavedDiscussions(),
        ]);

        if (!isMounted) return;

        if (articlesRes.status === "fulfilled") {
          setArticles(articlesRes.value.data);
        }
        if (resourcesRes.status === "fulfilled") {
          setResources(resourcesRes.value.data || []);
        }
        if (discussionsRes.status === "fulfilled") {
          setDiscussions(discussionsRes.value);
        }

        if (
          articlesRes.status === "rejected" &&
          resourcesRes.status === "rejected" &&
          discussionsRes.status === "rejected"
        ) {
          setError(getApiErrorMessage(resourcesRes.reason, "Failed to load saved items."));
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void loadSavedItems();

    return () => {
      isMounted = false;
    };
  }, []);

  const replaceDiscussion = (id: string, updated: Discussion): void => {
    setDiscussions((current) => current.map((d) => (d.id === id ? updated : d)));
  };

  const handleLiveDiscussionCounts = useCallback((id: string, counts: DiscussionCounts): void => {
    setDiscussions((prev) => prev.map((d) => (d.id === id ? { ...d, ...counts } : d)));
  }, []);

  const handleLiveResourceCounts = useCallback((id: string, counts: ResourceCounts): void => {
    setResources((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              upvoteCount: counts.upvoteCount ?? r.upvoteCount,
              downvoteCount: counts.downvoteCount ?? r.downvoteCount,
              saveCount: counts.saveCount ?? r.saveCount,
            }
          : r,
      ),
    );
  }, []);

  const handleLiveCommentUpdate = useCallback(async (): Promise<void> => {
    if (!selectedDiscussionId) return;
    try {
      const updatedDiscussion = await getDiscussionById(selectedDiscussionId);
      setDiscussions((prev) =>
        prev.map((d) => (d.id === selectedDiscussionId ? updatedDiscussion : d)),
      );
    } catch {
      // Silently ignore real-time refresh failures
    }
  }, [selectedDiscussionId]);

  useLiveHub({
    type: "discussion-comment",
    id: selectedDiscussionId,
    enabled: Boolean(selectedDiscussionId),
    onUpdate: () => {
      void handleLiveCommentUpdate();
    },
  });

  const handleUnsaveArticle = async (id: string): Promise<void> => {
    const prev = articles;
    setArticles((p) => p.filter((a) => a.id !== id));
    try {
      await saveArticle(id);
      toast.success("Removed from saved articles");
    } catch (err: unknown) {
      setArticles(prev);
      toast.error(getApiErrorMessage(err, "Failed to remove saved article"));
    }
  };

  const handleUnsaveResource = async (id: string): Promise<void> => {
    const prev = resources;
    setResources((p) => p.filter((r) => r.id !== id));
    try {
      await saveResource(id, false);
      toast.success("Removed from saved resources");
    } catch (err: unknown) {
      setResources(prev);
      toast.error(getApiErrorMessage(err, "Failed to remove saved resource"));
    }
  };

  const selectedDiscussion = useMemo(
    () => discussions.find((d) => d.id === selectedDiscussionId) ?? null,
    [discussions, selectedDiscussionId],
  );

  const handleUnsaveDiscussion = async (id: string): Promise<void> => {
    const prev = discussions;
    setDiscussions((p) => p.filter((d) => d.id !== id));
    try {
      await saveDiscussion(id);
      toast.success("Removed from saved discussions");
    } catch (err: unknown) {
      setDiscussions(prev);
      toast.error(getApiErrorMessage(err, "Failed to remove saved discussion"));
    }
  };

  const handleVoteDiscussion = async (
    discussionId: string,
    direction: "up" | "down",
  ): Promise<void> => {
    if (direction === "down") return;

    const prev = discussions;
    setDiscussions((current) =>
      current.map((d) =>
        d.id === discussionId
          ? { ...d, isLiked: !d.isLiked, likeCount: (d.likeCount ?? 0) + (d.isLiked ? -1 : 1) }
          : d,
      ),
    );

    try {
      await likeDiscussion(discussionId);
    } catch {
      setDiscussions(prev);
      toast.error("Unable to like this discussion.");
    }
  };

  const handleOpenDiscussionDetails = async (discussion: Discussion): Promise<void> => {
    setSelectedDiscussionId(discussion.id);
    try {
      replaceDiscussion(discussion.id, await getDiscussionById(discussion.id));
    } catch {
      toast.error("Unable to load the discussion details.");
    }
  };

  const handleAddDiscussionComment = async (
    discussionId: string,
    content: string,
  ): Promise<void> => {
    try {
      await createDiscussionReply(discussionId, { content });
      replaceDiscussion(discussionId, await getDiscussionById(discussionId));
    } catch {
      toast.error("Unable to post your reply.");
    }
  };

  const handleDeleteDiscussionComment = async (
    discussionId: string,
    commentId: string,
  ): Promise<void> => {
    const prev = discussions;
    setDiscussions((current) =>
      current.map((d) =>
        d.id === discussionId
          ? {
              ...d,
              comments: d.comments.filter((c) => c.id !== commentId),
              commentsCount: Math.max(0, d.commentsCount - 1),
            }
          : d,
      ),
    );

    try {
      await deleteDiscussionReply(discussionId, commentId);
      toast.success("Reply deleted");
    } catch {
      setDiscussions(prev);
      toast.error("Unable to delete this reply.");
    }
  };

  const handleDeleteDiscussion = async (discussionId: string): Promise<void> => {
    const prev = discussions;
    setDiscussions((p) => p.filter((d) => d.id !== discussionId));
    if (selectedDiscussionId === discussionId) {
      setSelectedDiscussionId(null);
    }

    try {
      await deleteDiscussion(discussionId);
      toast.success("Discussion deleted");
    } catch {
      setDiscussions(prev);
      toast.error("Unable to delete this discussion.");
    }
  };

  const handleVoteDiscussionComment = async (
    discussionId: string,
    commentId: string,
    direction: "up" | "down",
  ): Promise<void> => {
    try {
      await voteDiscussionReply(discussionId, commentId, direction === "up" ? 0 : 1);
      replaceDiscussion(discussionId, await getDiscussionById(discussionId));
    } catch {
      toast.error("Unable to vote on this reply.");
    }
  };

  const search = searchQuery.trim().toLowerCase();

  const filteredArticles = useMemo(() => filterSavedArticles(articles, search), [articles, search]);
  const filteredResources = useMemo(
    () => filterSavedResources(resources, search),
    [resources, search],
  );
  const filteredDiscussions = useMemo(
    () => filterSavedDiscussions(discussions, search),
    [discussions, search],
  );

  const totalCount = articles.length + resources.length + discussions.length;

  const tabItems = [
    { id: "all", label: "All", count: totalCount },
    { id: "articles", label: "Articles", count: articles.length },
    { id: "resources", label: "Resources", count: resources.length },
    { id: "discussions", label: "Discussions", count: discussions.length },
  ];

  const showArticles = isTabShowing(activeTab, "articles");
  const showResources = isTabShowing(activeTab, "resources");
  const showDiscussions = isTabShowing(activeTab, "discussions");

  const visibleCount =
    (showArticles ? filteredArticles.length : 0) +
    (showResources ? filteredResources.length : 0) +
    (showDiscussions ? filteredDiscussions.length : 0);

  return {
    currentUserId,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    search,
    isLoading,
    error,
    totalCount,
    tabItems,
    visibleCount,
    showArticles,
    showResources,
    showDiscussions,
    filteredArticles,
    filteredResources,
    filteredDiscussions,
    selectedDiscussion,
    closeDiscussion: () => setSelectedDiscussionId(null),
    handleLiveDiscussionCounts,
    handleLiveResourceCounts,
    handleUnsaveArticle,
    handleUnsaveResource,
    handleUnsaveDiscussion,
    handleVoteDiscussion,
    handleOpenDiscussionDetails,
    handleAddDiscussionComment,
    handleDeleteDiscussionComment,
    handleDeleteDiscussion,
    handleVoteDiscussionComment,
  };
}
