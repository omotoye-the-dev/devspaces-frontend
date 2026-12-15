import { describe, expect, it } from "vitest";
import {
  applyVoteResponse,
  calculateVoteTransition,
  getVoteState,
  withVoteState,
} from "@/features/resources/utils/voteHelper";

const none = { upvoteCount: 2, downvoteCount: 1, isUpvotedByMe: false, isDownvotedByMe: false };

describe("calculateVoteTransition", () => {
  it("adds and removes an upvote", () => {
    const up = calculateVoteTransition(none, 0);
    expect(up.allowed).toBe(true);
    expect(up.optimisticState).toMatchObject({ isUpvotedByMe: true, upvoteCount: 3 });
    expect(calculateVoteTransition(up.optimisticState, 0).optimisticState).toEqual(none);
  });

  it("refuses to switch directly from one vote to the other", () => {
    const upvoted = { ...none, isUpvotedByMe: true };
    const result = calculateVoteTransition(upvoted, 1);
    expect(result.allowed).toBe(false);
    expect(result.optimisticState).toBe(upvoted);
  });
});

describe("applyVoteResponse", () => {
  it("prefers server values and falls back to the optimistic state", () => {
    expect(applyVoteResponse(none, null)).toBe(none);
    expect(applyVoteResponse(none, { upvotesCount: 9, isUpvoted: true })).toEqual({
      ...none,
      upvoteCount: 9,
      isUpvotedByMe: true,
    });
  });
});

describe("getVoteState / withVoteState", () => {
  it("fills missing fields and writes the state back", () => {
    expect(getVoteState({ upvoteCount: 1 })).toEqual({
      upvoteCount: 1,
      downvoteCount: 0,
      isUpvotedByMe: false,
      isDownvotedByMe: false,
    });
    const item = { id: "r", title: "T", upvoteCount: 0 };
    expect(withVoteState(item, none)).toEqual({ id: "r", title: "T", ...none });
  });
});
