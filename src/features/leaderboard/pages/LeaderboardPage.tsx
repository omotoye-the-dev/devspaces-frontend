import type { JSX } from "react";
import { useLeaderboardPage } from "@/features/leaderboard/hooks/useLeaderboardPage";
import { LeaderboardHeader } from "@/features/leaderboard/components/leaderboard-page/LeaderboardHeader";
import { LeaderboardCategoryBar } from "@/features/leaderboard/components/leaderboard-page/LeaderboardCategoryBar";
import { LeaderboardSkeleton } from "@/features/leaderboard/components/leaderboard-page/LeaderboardSkeleton";
import { LeaderboardEmptyState } from "@/features/leaderboard/components/leaderboard-page/LeaderboardEmptyState";
import { LeaderboardPodium } from "@/features/leaderboard/components/leaderboard-page/LeaderboardPodium";
import { LeaderboardRankings } from "@/features/leaderboard/components/leaderboard-page/LeaderboardRankings";

export default function LeaderboardPage(): JSX.Element {
  const {
    activeCategory,
    setActiveCategory,
    search,
    setSearch,
    apiMessage,
    isLoading,
    leaderboardData,
    rankedUsers,
    topThree,
    hasApiErrors,
  } = useLeaderboardPage();

  return (
    <div className="min-h-screen w-full bg-background text-text">
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <LeaderboardHeader search={search} onSearchChange={setSearch} />

        {hasApiErrors && (
          <section className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {apiMessage || "Leaderboard data is temporarily unavailable."}
          </section>
        )}

        <LeaderboardCategoryBar
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          category={leaderboardData}
        />

        {isLoading ? (
          <LeaderboardSkeleton />
        ) : leaderboardData.topContributors.length === 0 && !hasApiErrors ? (
          <LeaderboardEmptyState categoryName={leaderboardData.categoryName} />
        ) : (
          <>
            <LeaderboardPodium users={topThree} />
            <LeaderboardRankings users={rankedUsers} />
          </>
        )}
      </div>
    </div>
  );
}
