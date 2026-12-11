import { describe, expect, it } from "vitest";
import {
  toggleLiked,
  toggleSaved,
  toggleUpvoted,
  updateById,
} from "@/features/home/utils/feedToggles";

describe("feed toggles", () => {
  it("toggleLiked flips liked and adjusts the count, and undoes itself", () => {
    const item = { id: "a", liked: false, likes: 4 };
    const liked = toggleLiked(item);
    expect(liked).toEqual({ id: "a", liked: true, likes: 5 });
    expect(toggleLiked(liked)).toEqual(item);
  });

  it("toggleSaved flips saved", () => {
    expect(toggleSaved({ saved: true })).toEqual({ saved: false });
  });

  it("toggleUpvoted adjusts upvotes", () => {
    expect(toggleUpvoted({ liked: true, upvotes: 2 })).toEqual({ liked: false, upvotes: 1 });
  });

  it("updateById changes only the matching item", () => {
    const items = [
      { id: "a", saved: false },
      { id: "b", saved: false },
    ];
    expect(updateById(items, "b", toggleSaved)).toEqual([
      { id: "a", saved: false },
      { id: "b", saved: true },
    ]);
  });
});
