import type { JSX } from "react";
import { HiOutlineFire } from "react-icons/hi2";
import { TrendingPostCard } from "@/features/home/components/TrendingPostCard";
import { TrendingDiscussionCard } from "@/features/home/components/TrendingDiscussionCard";
import { TrendingResourceCard } from "@/features/home/components/TrendingResourceCard";
import { FeedSkeleton } from "@/features/home/components/FeedSkeleton";
import type { TrendingFeedItem } from "@/features/home/types/home.types";

interface TrendingFeedListProps {
  items: TrendingFeedItem[];
  isLoading: boolean;
  onLikePost: (id: string) => void;
  onSavePost: (id: string) => void;
  onLikeDiscussion: (id: string) => void;
}

export function TrendingFeedList({
  items,
  isLoading,
  onLikePost,
  onSavePost,
  onLikeDiscussion,
}: TrendingFeedListProps): JSX.Element {
  if (isLoading) return <FeedSkeleton />;

  if (items.length === 0) {
    return (
      <div className="bg-white border border-border rounded-lg p-10 text-center space-y-2">
        <HiOutlineFire className="w-7 h-7 text-text/20 mx-auto mb-1" />
        <p className="text-base font-semibold text-text">Nothing trending yet</p>
        <p className="text-xs text-text/50">Check back soon for hot content.</p>
      </div>
    );
  }

  return (
    <>
      {items.map((item) => {
        if (item.kind === "post")
          return (
            <TrendingPostCard
              key={`post-${item.id}`}
              item={item}
              onLike={() => onLikePost(item.id)}
              onSave={() => onSavePost(item.id)}
            />
          );
        if (item.kind === "discussion")
          return (
            <TrendingDiscussionCard
              key={`disc-${item.id}`}
              item={item}
              onLike={() => onLikeDiscussion(item.id)}
            />
          );
        return <TrendingResourceCard key={`res-${item.id}`} item={item} />;
      })}
    </>
  );
}
