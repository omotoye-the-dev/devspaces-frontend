import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getResources, getResourceCategories } from "@/features/resources/api/resources.api";
import { useResourceListActions } from "@/features/resources/hooks/useResourceListActions";
import type {
  ResourceListItem,
  ResourceItem,
  ResourceCounts,
} from "@/features/resources/types/resources.types";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { useRequireAuth } from "@/features/auth/hooks/useRequireAuth";
import {
  CATEGORY_PARAM_MAP,
  SORT_PARAM_MAP,
} from "@/features/resources/constants/resourceListOptions";
import { RESOURCES_PAGE_SIZE } from "@/features/resources/constants/resource.constants";

/** Resources list: category/sort/search filters, paging, live counts, voting, saving and the add/detail modals. */
export function useResourcesList() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("most_upvoted");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);

  const [resources, setResources] = useState<ResourceListItem[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSelectCategory = (categoryId: string): void => {
    setSelectedCategory(categoryId);
    setPage(1);
  };

  const handleSelectSort = (sortValue: string): void => {
    setSortBy(sortValue);
    setPage(1);
  };

  const handleLiveCounts = useCallback((id: string, counts: ResourceCounts): void => {
    setResources((prev) => prev.map((r) => (r.id === id ? { ...r, ...counts } : r)));
  }, []);

  const [refreshKey, setRefreshKey] = useState<number>(0);

  const filterKey = `${selectedCategory}-${sortBy}-${debouncedSearch}-${page}-${refreshKey}`;
  const [prevFilterKey, setPrevFilterKey] = useState<string>(filterKey);
  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setIsLoading(true);
    setError(null);
  }

  useEffect(() => {
    let isMounted = true;

    async function loadCategoryCounts(): Promise<void> {
      try {
        const res = await getResourceCategories();
        if (isMounted && Array.isArray(res.data)) {
          const counts: Record<string, number> = {
            all: 0,
            courses: 0,
            course: 0,
            documentation: 0,
            documentations: 0,
            books: 0,
            book: 0,
            videos: 0,
            video: 0,
            repositories: 0,
            repository: 0,
            tools: 0,
            tool: 0,
          };
          let total = 0;
          res.data.forEach((cat) => {
            const key = cat.name.toLowerCase();
            total += cat.count;

            counts[key] = cat.count;

            if (key === "repository" || key === "repositories") {
              counts["repositories"] = cat.count;
              counts["repository"] = cat.count;
            } else if (key === "course" || key === "courses") {
              counts["courses"] = cat.count;
              counts["course"] = cat.count;
            } else if (key === "documentation" || key === "documentations") {
              counts["documentation"] = cat.count;
              counts["documentations"] = cat.count;
            } else if (key === "book" || key === "books") {
              counts["books"] = cat.count;
              counts["book"] = cat.count;
            } else if (key === "video" || key === "videos") {
              counts["videos"] = cat.count;
              counts["video"] = cat.count;
            } else if (key === "tool" || key === "tools") {
              counts["tools"] = cat.count;
              counts["tool"] = cat.count;
            } else {
              counts[`${key}s`] = cat.count;
            }
          });
          counts["all"] = total;
          setCategoryCounts(counts);
        }
      } catch {
        // Non-critical background enhancement
      }
    }

    void loadCategoryCounts();

    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  useEffect(() => {
    let isMounted = true;

    async function loadResources(): Promise<void> {
      try {
        const categoryParam = CATEGORY_PARAM_MAP[selectedCategory.toLowerCase()];
        const sortByParam = SORT_PARAM_MAP[sortBy] ?? "upvotes";

        const res = await getResources({
          page,
          pageSize: RESOURCES_PAGE_SIZE,
          search: debouncedSearch.trim() || undefined,
          category: categoryParam || undefined,
          sortBy: sortByParam,
        });

        if (isMounted) {
          setResources(res.data || []);
          if (res.pagination) {
            setTotalPages(res.pagination.totalPages || 1);
            setTotalCount(res.pagination.totalCount || 0);
          }
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(getApiErrorMessage(err, "Failed to load resources."));
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadResources();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory, sortBy, debouncedSearch, page, refreshKey]);

  // Sort the loaded page client-side so a sort change reorders instantly,
  // before the server refetch lands (and live count updates keep order correct).
  const sortedResources = useMemo<ResourceListItem[]>(() => {
    const byDateDesc = (a: ResourceListItem, b: ResourceListItem): number =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

    const comparators: Record<string, (a: ResourceListItem, b: ResourceListItem) => number> = {
      most_upvoted: (a, b) => (b.upvoteCount ?? 0) - (a.upvoteCount ?? 0),
      most_recent: byDateDesc,
      most_downloaded: (a, b) => (b.downloadCount ?? 0) - (a.downloadCount ?? 0),
      most_saved: (a, b) => (b.saveCount ?? 0) - (a.saveCount ?? 0),
    };

    const compare = comparators[sortBy] ?? comparators.most_upvoted;
    return [...resources].sort((a, b) => compare(a, b) || byDateDesc(a, b));
  }, [resources, sortBy]);

  const requireAuth = useRequireAuth();

  const { handleUpvote, handleDownvote, handleBookmark } = useResourceListActions(
    resources,
    setResources,
  );

  const handleOpenAddResource = (): void => {
    if (requireAuth("add a resource")) setIsModalOpen(true);
  };

  const handleCardClick = (cardItem: ResourceItem): void => {
    navigate(`/resources/${cardItem.id}`);
  };

  const handleVoteChangeFromModal = (
    resId: string,
    isUpvoted: boolean,
    newCount: number,
    isDownvoted?: boolean,
    newDownvoteCount?: number,
  ): void => {
    setResources((prev) =>
      prev.map((r) =>
        r.id === resId
          ? {
              ...r,
              isUpvotedByMe: isUpvoted,
              upvoteCount: newCount,
              ...(isDownvoted !== undefined ? { isDownvotedByMe: isDownvoted } : {}),
              ...(newDownvoteCount !== undefined ? { downvoteCount: newDownvoteCount } : {}),
            }
          : r,
      ),
    );
  };

  const handleSaveChangeFromModal = (resId: string, isSaved: boolean): void => {
    setResources((prev) => prev.map((r) => (r.id === resId ? { ...r, isSavedByMe: isSaved } : r)));
  };

  const handleCreateSuccess = (): void => {
    setRefreshKey((k) => k + 1);
  };

  const handleClearFilters = (): void => {
    setSelectedCategory("all");
    setSearchQuery("");
    setDebouncedSearch("");
    setSortBy("most_upvoted");
    setPage(1);
  };

  return {
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    debouncedSearch,
    setDebouncedSearch,
    page,
    setPage,
    totalPages,
    setTotalPages,
    totalCount,
    setTotalCount,
    resources,
    setResources,
    categoryCounts,
    setCategoryCounts,
    isLoading,
    setIsLoading,
    error,
    setError,
    isModalOpen,
    setIsModalOpen,
    selectedDetailId,
    setSelectedDetailId,
    refreshKey,
    setRefreshKey,
    prevFilterKey,
    setPrevFilterKey,
    navigate,
    handleSelectCategory,
    handleSelectSort,
    handleLiveCounts,
    filterKey,
    sortedResources,
    requireAuth,
    handleUpvote,
    handleDownvote,
    handleBookmark,
    handleOpenAddResource,
    handleCardClick,
    handleVoteChangeFromModal,
    handleSaveChangeFromModal,
    handleCreateSuccess,
    handleClearFilters,
  };
}

export type UseResourcesListResult = ReturnType<typeof useResourcesList>;
