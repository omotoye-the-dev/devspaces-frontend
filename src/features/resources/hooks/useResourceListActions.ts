import type { Dispatch, MouseEvent, SetStateAction } from "react";
import { voteResource, saveResource } from "@/features/resources/api/resources.api";
import {
  applyVoteResponse,
  calculateVoteTransition,
  getVoteState,
  withVoteState,
} from "@/features/resources/utils/voteHelper";
import type { ResourceListItem, VoteState } from "@/features/resources/types/resources.types";
import type { VoteAction } from "@/features/resources/constants/resourceEnums";
import { useRequireAuth } from "@/features/auth/hooks/useRequireAuth";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { toast } from "@/shared/hooks/useToast";

const VOTE_COPY: Record<VoteAction, { action: string; error: string }> = {
  0: { action: "upvote this resource", error: "Failed to record vote" },
  1: { action: "downvote this resource", error: "Failed to record downvote" },
};

type ButtonEvent = MouseEvent<HTMLButtonElement>;

/** Optimistic upvote, downvote and bookmark for one item in a list of resources. */
export function useResourceListActions(
  resources: ResourceListItem[],
  setResources: Dispatch<SetStateAction<ResourceListItem[]>>,
) {
  const requireAuth = useRequireAuth();

  const setVoteState = (id: string, state: VoteState): void =>
    setResources((prev) => prev.map((r) => (r.id === id ? withVoteState(r, state) : r)));

  const setSaved = (id: string, isSavedByMe: boolean): void =>
    setResources((prev) => prev.map((r) => (r.id === id ? { ...r, isSavedByMe } : r)));

  const vote = async (id: string, e: ButtonEvent, voteType: VoteAction): Promise<void> => {
    if (!requireAuth(VOTE_COPY[voteType].action)) return;
    e.stopPropagation();
    const target = resources.find((r) => r.id === id);
    if (!target) return;

    const currentVoteState = getVoteState(target);
    const transition = calculateVoteTransition(currentVoteState, voteType);
    if (!transition.allowed) {
      if (transition.reason) {
        toast.info(transition.reason);
      }
      return;
    }

    setVoteState(id, transition.optimisticState);

    try {
      const res = await voteResource(id, voteType);
      setVoteState(id, applyVoteResponse(transition.optimisticState, res.data));
    } catch (err: unknown) {
      setVoteState(id, currentVoteState);
      toast.error(getApiErrorMessage(err, VOTE_COPY[voteType].error));
    }
  };

  const handleBookmark = async (id: string, e: ButtonEvent): Promise<void> => {
    if (!requireAuth("save this resource")) return;
    e.stopPropagation();
    const target = resources.find((r) => r.id === id);
    if (!target) return;

    const nextSaved = !target.isSavedByMe;
    setSaved(id, nextSaved);

    try {
      await saveResource(id, nextSaved);
      toast.success(nextSaved ? "Saved to your bookmarks" : "Removed from bookmarks");
    } catch (err: unknown) {
      setSaved(id, !nextSaved);
      toast.error(getApiErrorMessage(err, "Failed to update saved status"));
    }
  };

  return {
    handleUpvote: (id: string, e: ButtonEvent) => vote(id, e, 0),
    handleDownvote: (id: string, e: ButtonEvent) => vote(id, e, 1),
    handleBookmark,
  };
}
