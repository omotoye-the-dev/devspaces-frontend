import { useCallback, useEffect, useRef, useState } from "react";
import { useAuthStore } from "@/store";
import { isProfileComplete } from "@/features/profile/utils/profileHelpers";
import { invalidateProfiles, useMyProfile } from "@/features/profile/api/profileQueries";
import { useHomeFeed } from "@/features/home/hooks/useHomeFeed";
import { useTrendingFeed } from "@/features/home/hooks/useTrendingFeed";
import { useSidebarTrending } from "@/features/home/hooks/useSidebarTrending";
import { useInfiniteScroll } from "@/features/home/hooks/useInfiniteScroll";
import {
  AUTH_ONLY_FEED_TABS,
  DEFAULT_FEED_TAB,
  FEED_SCROLL_ROOT_MARGIN,
  TRENDING_SCROLL_ROOT_MARGIN,
} from "@/features/home/constants/home.constants";

export function useHomePage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [activeTab, setActiveTab] = useState<string>(DEFAULT_FEED_TAB);
  const activeTabRef = useRef<string>(DEFAULT_FEED_TAB);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const feed = useHomeFeed();
  const trending = useTrendingFeed();
  const sidebar = useSidebarTrending(isAuthenticated);

  const { data: myProfile } = useMyProfile(isAuthenticated);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const showOnboarding =
    isAuthenticated && Boolean(myProfile) && !isProfileComplete(myProfile) && !onboardingDone;

  const isTrendingTab = activeTab === "Trending";
  const isGuestGated = !isAuthenticated && AUTH_ONLY_FEED_TABS.includes(activeTab);

  const { fetchArticles, nextPageRef, setHasMore } = feed;
  const { fetchTrendingInitial, loadMoreTrending } = trending;

  useEffect(() => {
    activeTabRef.current = activeTab;
    if (isGuestGated) return;
    if (activeTab === "Trending") {
      queueMicrotask(() => {
        void fetchTrendingInitial();
      });
    } else {
      nextPageRef.current = 1;
      queueMicrotask(() => {
        setHasMore(true);
        void fetchArticles(activeTab, 1, true);
      });
    }
  }, [activeTab, isGuestGated, fetchArticles, fetchTrendingInitial, nextPageRef, setHasMore]);

  const { hasMore, isFetchingMore, isLoading } = feed;
  const loadMoreArticles = useCallback(() => {
    if (hasMore && !isFetchingMore && !isLoading) {
      void fetchArticles(activeTabRef.current, nextPageRef.current, false);
    }
  }, [hasMore, isFetchingMore, isLoading, fetchArticles, nextPageRef]);

  const { isTrendingInitLoading, isTrendingFetchingMore } = trending;
  const loadMoreTrendingItems = useCallback(() => {
    if (!isTrendingInitLoading && !isTrendingFetchingMore) {
      void loadMoreTrending();
    }
  }, [isTrendingInitLoading, isTrendingFetchingMore, loadMoreTrending]);

  useInfiniteScroll(
    sentinelRef,
    !isTrendingTab && !isGuestGated,
    loadMoreArticles,
    FEED_SCROLL_ROOT_MARGIN,
  );
  useInfiniteScroll(
    sentinelRef,
    isTrendingTab && !isGuestGated,
    loadMoreTrendingItems,
    TRENDING_SCROLL_ROOT_MARGIN,
  );

  const completeOnboarding = (): void => {
    setOnboardingDone(true);
    void invalidateProfiles();
  };

  return {
    isAuthenticated,
    activeTab,
    setActiveTab,
    isTrendingTab,
    isGuestGated,
    sentinelRef,
    feed,
    trending,
    sidebar,
    showOnboarding,
    completeOnboarding,
  };
}
