import type { JSX } from "react";
import { HomeArticleCard } from "@/features/home/components/HomeArticleCard";
import { FeedSkeleton } from "@/features/home/components/FeedSkeleton";
import type { ArticleFeedItem } from "@/features/home/types/home.types";

interface ArticleFeedListProps {
  activeTab: string;
  articles: ArticleFeedItem[];
  isLoading: boolean;
  onLike: (id: string) => void;
  onSave: (id: string) => void;
}

export function ArticleFeedList({
  activeTab,
  articles,
  isLoading,
  onLike,
  onSave,
}: ArticleFeedListProps): JSX.Element {
  if (isLoading) return <FeedSkeleton />;

  if (articles.length === 0) {
    return (
      <div className="bg-white border border-border rounded-lg p-10 text-center space-y-2">
        <p className="text-base font-semibold text-text">No articles found in {activeTab}</p>
        <p className="text-xs text-text/50">
          {activeTab === "Following"
            ? "Follow authors to see their latest articles here."
            : "Check back later for updates."}
        </p>
      </div>
    );
  }

  return (
    <>
      {articles.map((article) => (
        <HomeArticleCard
          key={article.id}
          article={article}
          onLike={() => onLike(article.id)}
          onSave={() => onSave(article.id)}
        />
      ))}
    </>
  );
}
