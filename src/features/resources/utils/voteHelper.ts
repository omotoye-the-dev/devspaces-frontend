import type {
  VoteResourceResponseData,
  VoteState,
  VoteTransitionResult,
} from "@/features/resources/types/resources.types";
import type { VoteAction } from "@/features/resources/constants/resourceEnums";

/**
 * Calculates optimistic state transition for voting on a resource.
 * Rules:
 * - Upvote is action 0
 * - Downvote is action 1
 * - Sending the action integer again resets/removes the vote.
 * - If user is upvoted and wants to downvote, user must click upvote again to remove it first.
 * - If user is downvoted and wants to upvote, user must click downvote again to remove it first.
 */
export function calculateVoteTransition(
  current: VoteState,
  targetAction: VoteAction,
): VoteTransitionResult {
  if (targetAction === 0) {
    if (current.isDownvotedByMe) {
      return {
        allowed: false,
        reason: "Please remove your downvote before upvoting.",
        optimisticState: current,
      };
    }

    const nextIsUpvoted = !current.isUpvotedByMe;
    const delta = nextIsUpvoted ? 1 : -1;

    return {
      allowed: true,
      action: 0,
      optimisticState: {
        ...current,
        isUpvotedByMe: nextIsUpvoted,
        upvoteCount: Math.max(0, current.upvoteCount + delta),
      },
    };
  }

  if (current.isUpvotedByMe) {
    return {
      allowed: false,
      reason: "Please remove your upvote before downvoting.",
      optimisticState: current,
    };
  }

  const nextIsDownvoted = !current.isDownvotedByMe;
  const delta = nextIsDownvoted ? 1 : -1;

  return {
    allowed: true,
    action: 1,
    optimisticState: {
      ...current,
      isDownvotedByMe: nextIsDownvoted,
      downvoteCount: Math.max(0, current.downvoteCount + delta),
    },
  };
}

/**
 * Merges server response into vote state, safely falling back to optimistic values
 * if the backend does not return specific fields.
 */
export function applyVoteResponse(
  fallbackState: VoteState,
  resData?: VoteResourceResponseData | null,
): VoteState {
  if (!resData) {
    return fallbackState;
  }

  const upvoteCount =
    typeof resData.upvoteCount === "number"
      ? resData.upvoteCount
      : typeof resData.upvotesCount === "number"
        ? resData.upvotesCount
        : fallbackState.upvoteCount;

  const downvoteCount =
    typeof resData.downvoteCount === "number"
      ? resData.downvoteCount
      : typeof resData.downvotesCount === "number"
        ? resData.downvotesCount
        : fallbackState.downvoteCount;

  const isUpvotedByMe =
    typeof resData.isUpvoted === "boolean"
      ? resData.isUpvoted
      : typeof resData.isUpvotedByMe === "boolean"
        ? resData.isUpvotedByMe
        : fallbackState.isUpvotedByMe;

  const isDownvotedByMe =
    typeof resData.isDownvoted === "boolean"
      ? resData.isDownvoted
      : typeof resData.isDownvotedByMe === "boolean"
        ? resData.isDownvotedByMe
        : fallbackState.isDownvotedByMe;

  return {
    upvoteCount,
    downvoteCount,
    isUpvotedByMe,
    isDownvotedByMe,
  };
}

type VoteFields = {
  upvoteCount?: number;
  downvoteCount?: number;
  isUpvotedByMe?: boolean;
  isDownvotedByMe?: boolean;
};

/** Reads the vote fields of a resource, filling in missing ones. */
export function getVoteState(item: VoteFields): VoteState {
  return {
    upvoteCount: item.upvoteCount ?? 0,
    downvoteCount: item.downvoteCount ?? 0,
    isUpvotedByMe: Boolean(item.isUpvotedByMe),
    isDownvotedByMe: Boolean(item.isDownvotedByMe),
  };
}

export function withVoteState<T extends VoteFields>(item: T, state: VoteState): T {
  return {
    ...item,
    isUpvotedByMe: state.isUpvotedByMe,
    isDownvotedByMe: state.isDownvotedByMe,
    upvoteCount: state.upvoteCount,
    downvoteCount: state.downvoteCount,
  };
}
