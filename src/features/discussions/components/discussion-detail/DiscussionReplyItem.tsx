import type { JSX } from "react";
import { Link } from "react-router-dom";
import { HiChevronUp, HiOutlineChevronUp, HiOutlineTrash } from "react-icons/hi2";
import { Avatar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import { formatTimeAgo } from "@/shared/lib/utils/date";
import type { DiscussionComment } from "@/features/discussions/types/discussions.types";

interface DiscussionReplyItemProps {
  comment: DiscussionComment;
  canDelete: boolean;
  onUpvote: () => void;
  onDelete: () => void;
}

export function DiscussionReplyItem({
  comment,
  canDelete,
  onUpvote,
  onDelete,
}: DiscussionReplyItemProps): JSX.Element {
  return (
    <div className="p-3.5 rounded-lg bg-background/40 border border-border/70 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Avatar
            size="xs"
            name={comment.author.name}
            src={comment.author.avatarUrl}
            href={`/profile/${comment.author.id}`}
          />
          <Link
            to={`/profile/${comment.author.id}`}
            className="font-semibold text-text hover:text-primary hover:underline"
          >
            {comment.author.name}
          </Link>
          <span className="text-text/40 font-mono">@{comment.author.username}</span>
        </div>
        <span className="text-text/40">{formatTimeAgo(comment.createdAt)}</span>
      </div>

      <p className="text-sm text-text/80 leading-relaxed whitespace-pre-wrap pl-1">
        {comment.content}
      </p>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onUpvote}
          aria-pressed={comment.isUpvoted}
          aria-label={comment.isUpvoted ? "Remove upvote" : "Upvote reply"}
          title={comment.isUpvoted ? "Remove upvote" : "Upvote"}
          className={cn(
            "inline-flex items-center gap-1.5 text-xs font-bold pl-1.5 pr-2.5 py-1 rounded-full border transition-all duration-150 cursor-pointer active:scale-90 tabular-nums",
            comment.isUpvoted
              ? "bg-primary text-white border-primary shadow-sm shadow-primary/30"
              : "bg-white text-text/60 border-border hover:border-primary/50 hover:text-primary hover:bg-primary/5",
          )}
        >
          {comment.isUpvoted ? (
            <HiChevronUp className="w-4 h-4" />
          ) : (
            <HiOutlineChevronUp className="w-4 h-4" />
          )}
          <span>{comment.upvotes}</span>
        </button>

        {canDelete && (
          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete reply"
            className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md text-text/50 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer ml-auto"
          >
            <HiOutlineTrash className="w-4 h-4" />
            <span>Delete</span>
          </button>
        )}
      </div>
    </div>
  );
}
