import type { Dispatch, SetStateAction } from "react";
import { voteResource, saveResource } from "@/features/resources/api/resources.api";
import {
  applyVoteResponse,
  calculateVoteTransition,
  getVoteState,
  withVoteState,
} from "@/features/resources/utils/voteHelper";
import type { ResourceDetail } from "@/features/resources/types/resources.types";
import type { VoteAction } from "@/features/resources/constants/resourceEnums";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { toast } from "@/shared/hooks/useToast";
import type { ResourceVoteChangeHandler } from "@/features/resources/types/resources.types";

interface UseResourceDetailActionsOptions {
  /** Return false to stop the action, e.g. to ask a guest to sign in. Receives "upvote this resource" etc. */
  canAct?: (action: string) => boolean;
  onVoteChange?: ResourceVoteChangeHandler;
  onSaveChange?: (resourceId: string, isSaved: boolean) => void;
  unsavedMessage?: string;
}

const VOTE_COPY: Record<VoteAction, { action: string; error: string }> = {
  0: { action: "upvote this resource", error: "Failed to record vote" },
  1: { action: "downvote this resource", error: "Failed to record downvote" },
};

/** Optimistic upvote, downvote and save for a single resource record. */
export function useResourceDetailActions(
  resource: ResourceDetail | null,
  setResource: Dispatch<SetStateAction<ResourceDetail | null>>,
  {
    canAct = () => true,
    onVoteChange,
    onSaveChange,
    unsavedMessage = "Removed from library",
  }: UseResourceDetailActionsOptions = {},
) {
  const vote = async (voteType: VoteAction): Promise<void> => {
    if (!canAct(VOTE_COPY[voteType].action)) return;
    if (!resource) return;

    const currentVoteState = getVoteState(resource);
    const transition = calculateVoteTransition(currentVoteState, voteType);
    if (!transition.allowed) {
      if (transition.reason) {
        toast.info(transition.reason);
      }
      return;
    }

    setResource((prev) => (prev ? withVoteState(prev, transition.optimisticState) : null));

    try {
      const res = await voteResource(resource.id, voteType);
      const reconciled = applyVoteResponse(transition.optimisticState, res.data);
      setResource((prev) => (prev ? withVoteState(prev, reconciled) : null));
      onVoteChange?.(
        resource.id,
        reconciled.isUpvotedByMe,
        reconciled.upvoteCount,
        reconciled.isDownvotedByMe,
        reconciled.downvoteCount,
      );
    } catch (err: unknown) {
      setResource((prev) => (prev ? withVoteState(prev, currentVoteState) : null));
      toast.error(getApiErrorMessage(err, VOTE_COPY[voteType].error));
    }
  };

  const handleSaveToggle = async (): Promise<void> => {
    if (!canAct("save this resource")) return;
    if (!resource) return;
    const nextSaved = !resource.isSavedByMe;

    setResource((prev) =>
      prev
        ? {
            ...prev,
            isSavedByMe: nextSaved,
            saveCount: Math.max(0, prev.saveCount + (nextSaved ? 1 : -1)),
          }
        : null,
    );

    try {
      await saveResource(resource.id, nextSaved);
      onSaveChange?.(resource.id, nextSaved);
      toast.success(nextSaved ? "Resource saved to library" : unsavedMessage);
    } catch (err: unknown) {
      setResource((prev) =>
        prev ? { ...prev, isSavedByMe: !nextSaved, saveCount: resource.saveCount } : null,
      );
      toast.error(getApiErrorMessage(err, "Failed to update save status"));
    }
  };

  return {
    handleVoteToggle: () => vote(0),
    handleDownvoteToggle: () => vote(1),
    handleSaveToggle,
  };
}
