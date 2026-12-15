import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/shared/hooks/useToast";
import { useLiveHub } from "@/shared/hooks/useLiveHub";
import { likeArticle } from "@/features/articles/api/articleApi";
import {
  CARD_INTERACTIVE_SELECTOR,
  readLivePostCounts,
} from "@/features/articles/utils/articleCard";

interface UseArticleCardActionsOptions {
  id: string;
  destinationHref: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  onLike?: (id: string) => Promise<void>;
  onBookmark?: () => void;
}

/**
 * Like state, live counts and click handling for an article card. When the parent
 * passes `onLike` it owns the like state; otherwise the card likes the article itself.
 */
export function useArticleCardActions({
  id,
  destinationHref,
  likes,
  comments,
  isLiked,
  onLike,
  onBookmark,
}: UseArticleCardActionsOptions) {
  const navigate = useNavigate();
  const [likedOverride, setLikedOverride] = useState<boolean | null>(null);
  const [likeOffset, setLikeOffset] = useState<number>(0);
  const [isLiking, setIsLiking] = useState<boolean>(false);

  const [liveLikes, setLiveLikes] = useState<number>(likes);
  const [liveComments, setLiveComments] = useState<number>(comments);

  // Re-sync if parent updates props (e.g. after a refetch)
  const [prevLikes, setPrevLikes] = useState<number>(likes);
  if (prevLikes !== likes) {
    setPrevLikes(likes);
    setLiveLikes(likes);
  }

  const [prevComments, setPrevComments] = useState<number>(comments);
  if (prevComments !== comments) {
    setPrevComments(comments);
    setLiveComments(comments);
  }

  useLiveHub<Record<string, unknown>>({
    type: "post",
    id,
    onUpdate: (data) => {
      const next = readLivePostCounts(data);
      if (next.likes !== null) setLiveLikes(next.likes);
      if (next.comments !== null) setLiveComments(next.comments);
    },
  });

  const hasLiked = onLike ? isLiked : likedOverride !== null ? likedOverride : isLiked;
  const likeCount = onLike ? liveLikes : Math.max(0, liveLikes + likeOffset);

  const handleCardClick = (e: MouseEvent<HTMLElement>): void => {
    if ((e.target as HTMLElement).closest(CARD_INTERACTIVE_SELECTOR)) return;
    navigate(destinationHref);
  };

  const handleCardKeyDown = (e: KeyboardEvent<HTMLElement>): void => {
    if (e.key === "Enter" || e.key === " ") {
      if ((e.target as HTMLElement).closest(CARD_INTERACTIVE_SELECTOR)) return;
      e.preventDefault();
      navigate(destinationHref);
    }
  };

  const handleLike = async (e: MouseEvent<HTMLButtonElement>): Promise<void> => {
    e.preventDefault();
    e.stopPropagation();
    if (isLiking) return;

    if (onLike) {
      setIsLiking(true);
      try {
        await onLike(id);
      } finally {
        setIsLiking(false);
      }
      return;
    }

    const wasLiked = hasLiked;
    const offsetDelta = wasLiked ? -1 : 1;
    setLikedOverride(!wasLiked);
    setLikeOffset((prev) => prev + offsetDelta);
    setIsLiking(true);
    try {
      await likeArticle(id);
    } catch {
      setLikedOverride(wasLiked);
      setLikeOffset((prev) => prev - offsetDelta);
      toast.error("Failed to update like status");
    } finally {
      setIsLiking(false);
    }
  };

  const handleBookmark = (e: MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    onBookmark?.();
  };

  return {
    hasLiked,
    likeCount,
    commentCount: liveComments,
    isLiking,
    handleCardClick,
    handleCardKeyDown,
    handleLike: (e: MouseEvent<HTMLButtonElement>) => void handleLike(e),
    handleBookmark,
  };
}

export type ArticleCardActions = ReturnType<typeof useArticleCardActions>;
