import type { JSX } from "react";
import {
  HeroBanner,
  FeedTabs,
  TrendingDiscussionsWidget,
  PopularResourcesWidget,
} from "@/features/articles/components";
import { OnboardingModal } from "@/features/onboarding/components/OnboardingModal";
import { useHomePage } from "@/features/home/hooks/useHomePage";
import { TrendingFilterBar } from "@/features/home/components/home-page/TrendingFilterBar";
import { GuestFeedPrompt } from "@/features/home/components/home-page/GuestFeedPrompt";
import { TrendingFeedList } from "@/features/home/components/home-page/TrendingFeedList";
import { ArticleFeedList } from "@/features/home/components/home-page/ArticleFeedList";
import { FeedEndMarker, FeedLoadingMore } from "@/features/home/components/home-page/FeedStatus";

export function HomePage(): JSX.Element {
  const {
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
  } = useHomePage();

  const showFeedEnd =
    !isTrendingTab &&
    !feed.isLoading &&
    !feed.isFetchingMore &&
    !feed.hasMore &&
    feed.articles.length > 0;
  const showTrendingEnd =
    isTrendingTab &&
    !trending.isTrendingInitLoading &&
    !trending.isTrendingFetchingMore &&
    !trending.trendingHasMore &&
    trending.trendingFeed.length > 0;

  return (
    <div className="w-full max-w-300 mx-auto font-inter">
      <div className="flex gap-6">
        <div className="flex-1 min-w-0 space-y-4">
          <HeroBanner />
          <FeedTabs activeTab={activeTab} onTabChange={setActiveTab} />

          {isTrendingTab && isAuthenticated && (
            <TrendingFilterBar
              value={trending.trendingFilter}
              onChange={trending.setTrendingFilter}
            />
          )}

          <div className="space-y-4 min-h-75">
            {isGuestGated ? (
              <GuestFeedPrompt activeTab={activeTab} />
            ) : isTrendingTab ? (
              <TrendingFeedList
                items={trending.trendingFeed}
                isLoading={trending.isTrendingInitLoading}
                onLikePost={(id) => void trending.handleTrendingLikePost(id)}
                onSavePost={(id) => void trending.handleTrendingSavePost(id)}
                onLikeDiscussion={(id) => void trending.handleTrendingLikeDiscussion(id)}
              />
            ) : (
              <ArticleFeedList
                activeTab={activeTab}
                articles={feed.articles}
                isLoading={feed.isLoading}
                onLike={(id) => void feed.handleLike(id)}
                onSave={(id) => void feed.handleSave(id)}
              />
            )}
          </div>

          {!isGuestGated && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}

          {feed.isFetchingMore && <FeedLoadingMore />}
          {(showFeedEnd || showTrendingEnd) && <FeedEndMarker />}
        </div>

        <aside className="hidden lg:flex flex-col gap-4 w-72 xl:w-80 shrink-0 sticky top-6 self-start max-h-[calc(100vh-3rem)] overflow-y-auto hover-scrollbar">
          {isAuthenticated && (
            <TrendingDiscussionsWidget
              discussions={sidebar.trendingSidebarItems}
              isLoading={sidebar.isSidebarLoading}
            />
          )}
          <PopularResourcesWidget />
        </aside>
      </div>

      <OnboardingModal open={showOnboarding} onComplete={completeOnboarding} />
    </div>
  );
}

export default HomePage;
