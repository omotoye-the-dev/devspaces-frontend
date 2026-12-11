import type { JSX } from "react";
import { DiscussionCard } from "@/features/discussions/components";
import { DiscussionLiveSync } from "@/features/discussions/components/DiscussionLiveSync";
import type { Discussion, DiscussionCounts } from "@/features/discussions/types/discussions.types";

interface SavedDiscussionListProps {
  discussions: Discussion[];
  currentUserId?: string;
  onLiveCounts: (id: string, counts: DiscussionCounts) => void;
  onOpenDetails: (discussion: Discussion) => void;
  onVote: (id: string, direction: "up" | "down") => void;
  onUnsave: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SavedDiscussionList({
  discussions,
  currentUserId,
  onLiveCounts,
  onOpenDetails,
  onVote,
  onUnsave,
  onDelete,
}: SavedDiscussionListProps): JSX.Element {
  return (
    <div className="space-y-3">
      {discussions.map((discussion) => (
        <div key={`discussion-${discussion.id}`}>
          <DiscussionLiveSync id={discussion.id} onCounts={onLiveCounts} />
          <DiscussionCard
            discussion={discussion}
            onOpenDetails={onOpenDetails}
            onVote={onVote}
            onToggleBookmark={onUnsave}
            onDelete={onDelete}
            isOwner={Boolean(currentUserId) && discussion.author.id === currentUserId}
          />
        </div>
      ))}
    </div>
  );
}
