import { useMemo, useState, type MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store";
import { toast } from "@/shared/hooks/useToast";
import { useTags } from "@/features/articles/api/tagQueries";
import type { Tag } from "@/features/articles/types/tag.types";
import { SIDEBAR_POPULAR_TAGS_LIMIT } from "@/shared/lib/constants/navigation";
import { TAG_FETCH_LIMIT } from "@/features/articles/constants/article.constants";
import { getActiveNavItem, getNavItemRoute } from "@/shared/lib/utils/navigation";

interface UseSidebarStateOptions {
  activeItem?: string;
  onSelect?: (itemId: string) => void;
  defaultCollapsed: boolean;
}

/** Collapse/hover state, active item, popular tags and navigation for the sidebar. */
export function useSidebarState({
  activeItem,
  onSelect,
  defaultCollapsed,
}: UseSidebarStateOptions) {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const [internalActiveItem, setInternalActiveItem] = useState("feed");
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const [isHovered, setIsHovered] = useState(false);

  const [prevDefaultCollapsed, setPrevDefaultCollapsed] = useState(defaultCollapsed);
  if (prevDefaultCollapsed !== defaultCollapsed) {
    setPrevDefaultCollapsed(defaultCollapsed);
    setIsCollapsed(defaultCollapsed);
  }

  const isExpanded = !isCollapsed || isHovered;

  // Lazily load the most-used tags the first time the sidebar is expanded. The list
  // is cached app-wide, so remounting the sidebar on navigation does not refetch it.
  const [tagsRequested, setTagsRequested] = useState(false);
  if (isExpanded && !tagsRequested) setTagsRequested(true);
  const { data: allTags, isLoading: isTagsLoading } = useTags(TAG_FETCH_LIMIT, tagsRequested);
  const popularTags = useMemo(
    () =>
      [...(allTags ?? [])]
        .sort((a, b) => (b.usageCount ?? 0) - (a.usageCount ?? 0))
        .slice(0, SIDEBAR_POPULAR_TAGS_LIMIT),
    [allTags],
  );

  const currentActive = activeItem ?? getActiveNavItem(location.pathname) ?? internalActiveItem;

  const handleLogout = (): void => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleToggleCollapse = (e: MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    if (isCollapsed) {
      setIsCollapsed(false);
    } else {
      setIsCollapsed(true);
      setIsHovered(false);
    }
  };

  const handleItemClick = (id: string): void => {
    setInternalActiveItem(id);
    onSelect?.(id);
    if (isCollapsed) {
      setIsHovered(false);
    }
    if (!onSelect) {
      const route = getNavItemRoute(id, isAuthenticated);
      if (route) navigate(route);
    }
  };

  const handleTagClick = (tag: Tag): void => {
    navigate(`/articles?tag=${encodeURIComponent(tag.slug || tag.name)}`);
  };

  return {
    isAuthenticated,
    isCollapsed,
    isHovered,
    isExpanded,
    currentActive,
    popularTags,
    isTagsLoading,
    onMouseEnter: () => {
      if (isCollapsed) setIsHovered(true);
    },
    onMouseLeave: () => {
      if (isHovered) setIsHovered(false);
    },
    handleLogout,
    handleLogin: () => navigate("/auth/sign-in"),
    handleToggleCollapse,
    handleItemClick,
    handleTagClick,
  };
}
