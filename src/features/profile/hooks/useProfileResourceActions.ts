import { useCallback, type Dispatch, type SetStateAction } from "react";
import { useResourceListActions } from "@/features/resources/hooks/useResourceListActions";
import type { ResourceListItem, ResourceCounts } from "@/features/resources/types/resources.types";

/** Live counts plus upvote / downvote / bookmark handlers for the profile's resource list. */
export function useProfileResourceActions(
  resources: ResourceListItem[],
  setResources: Dispatch<SetStateAction<ResourceListItem[]>>,
) {
  const handleLiveResourceCounts = useCallback(
    (id: string, counts: ResourceCounts): void => {
      setResources((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                upvoteCount: counts.upvoteCount ?? r.upvoteCount,
                downvoteCount: counts.downvoteCount ?? r.downvoteCount,
                saveCount: counts.saveCount ?? r.saveCount,
              }
            : r,
        ),
      );
    },
    [setResources],
  );

  const { handleUpvote, handleDownvote, handleBookmark } = useResourceListActions(
    resources,
    setResources,
  );

  return {
    handleLiveResourceCounts,
    handleResourceUpvote: handleUpvote,
    handleResourceDownvote: handleDownvote,
    handleResourceBookmark: handleBookmark,
  };
}
