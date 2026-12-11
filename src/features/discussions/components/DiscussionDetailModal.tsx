import { useMemo, type JSX } from "react";
import { Link } from "react-router-dom";
import { HiOutlineChatBubbleLeftEllipsis } from "react-icons/hi2";
import { Modal, EmptyState } from "@/shared/ui";
import { formatTimeAgo } from "@/shared/lib/utils/date";
import { toast } from "@/shared/hooks/useToast";
import { confirmDialog } from "@/shared/hooks/useConfirmDialog";
import type { Discussion } from "@/features/discussions/types/discussions.types";
import {
  DELETE_DISCUSSION_CONFIRM,
  DELETE_REPLY_CONFIRM,
} from "@/features/discussions/constants/discussion.constants";
import {
  getDiscussionShareUrl,
  sortNewestFirst,
} from "@/features/discussions/utils/discussionComments";
import { DiscussionDetailBody } from "@/features/discussions/components/discussion-detail/DiscussionDetailBody";
import { DiscussionReplyForm } from "@/features/discussions/components/discussion-detail/DiscussionReplyForm";
import { DiscussionReplyItem } from "@/features/discussions/components/discussion-detail/DiscussionReplyItem";

export interface DiscussionDetailModalProps {
  discussion: Discussion | null;
  open: boolean;
  onClose: () => void;
  onVote: (discussionId: string, direction: "up" | "down") => void;
  onAddComment: (discussionId: string, content: string) => void;
  onVoteComment: (discussionId: string, commentId: string, direction: "up" | "down") => void;
  onToggleBookmark?: (discussionId: string) => void;
  onTagClick?: (tag: string) => void;
  onDelete?: (discussionId: string) => void;
  onDeleteComment?: (discussionId: string, commentId: string) => void;
  currentUserId?: string;
  isOwner?: boolean;
}

export function DiscussionDetailModal({
  discussion,
  open,
  onClose,
  onVote,
  onAddComment,
  onVoteComment,
  onToggleBookmark,
  onTagClick,
  onDelete,
  onDeleteComment,
  currentUserId,
  isOwner = false,
}: DiscussionDetailModalProps): JSX.Element | null {
  const sortedComments = useMemo(
    () => sortNewestFirst(discussion?.comments ?? []),
    [discussion?.comments],
  );

  if (!discussion) return null;

  const handleShare = (): void => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(getDiscussionShareUrl(window.location.origin, discussion.id));
      toast.success("Discussion link copied to clipboard");
    }
  };

  const handleDelete = async (): Promise<void> => {
    if (await confirmDialog(DELETE_DISCUSSION_CONFIRM)) {
      onDelete?.(discussion.id);
    }
  };

  const handleDeleteComment = async (commentId: string): Promise<void> => {
    if (await confirmDialog(DELETE_REPLY_CONFIRM)) {
      onDeleteComment?.(discussion.id, commentId);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="xl"
      title={
        <div className="flex items-center gap-2 pr-6">
          <span className="text-xs uppercase font-bold tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
            Question
          </span>
          <Link
            to={`/profile/${discussion.author.id}`}
            className="text-xs text-text/50 font-normal hover:text-primary hover:underline"
          >
            Posted by @{discussion.author.username}
          </Link>
        </div>
      }
      description={
        <span className="flex items-center gap-2 text-xs text-text/50">
          <span>{formatTimeAgo(discussion.createdAt)}</span>
          <span>•</span>
          <span>{discussion.commentsCount} comments</span>
        </span>
      }
    >
      <div className="space-y-6">
        <DiscussionDetailBody
          discussion={discussion}
          isOwner={isOwner}
          onVote={() => onVote(discussion.id, "up")}
          onTagClick={(tag) => {
            onClose();
            onTagClick?.(tag);
          }}
          onShare={handleShare}
          onToggleBookmark={() => onToggleBookmark?.(discussion.id)}
          onDelete={() => void handleDelete()}
        />

        <hr className="border-border" />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-text flex items-center gap-2">
              <HiOutlineChatBubbleLeftEllipsis className="w-5 h-5 text-primary" />
              <span>Responses & Discussion ({discussion.comments.length})</span>
            </h2>
          </div>

          <DiscussionReplyForm onSubmit={(content) => onAddComment(discussion.id, content)} />

          {discussion.comments.length === 0 ? (
            <div className="py-6 px-4 bg-background/50 rounded-lg border border-dashed border-border text-center">
              <EmptyState
                size="sm"
                title="No replies yet"
                description="Be the first to share your insights and help answer this question!"
              />
            </div>
          ) : (
            <div className="space-y-3 pt-2">
              {sortedComments.map((comment) => (
                <DiscussionReplyItem
                  key={comment.id}
                  comment={comment}
                  canDelete={
                    Boolean(onDeleteComment) &&
                    Boolean(currentUserId) &&
                    comment.author.id === currentUserId
                  }
                  onUpvote={() => onVoteComment(discussion.id, comment.id, "up")}
                  onDelete={() => void handleDeleteComment(comment.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
