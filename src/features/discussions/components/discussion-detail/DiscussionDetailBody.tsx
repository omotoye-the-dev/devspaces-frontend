import type { JSX } from "react";
import { Link } from "react-router-dom";
import {
  HiHeart,
  HiOutlineHeart,
  HiOutlineShare,
  HiOutlineBookmark,
  HiBookmark,
  HiOutlineTrash,
} from "react-icons/hi2";
import { Avatar, Tag } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { Discussion } from "@/features/discussions/types/discussions.types";

interface DiscussionDetailBodyProps {
  discussion: Discussion;
  isOwner: boolean;
  onVote: () => void;
  onTagClick: (tag: string) => void;
  onShare: () => void;
  onToggleBookmark: () => void;
  onDelete: () => void;
}

export function DiscussionDetailBody({
  discussion,
  isOwner,
  onVote,
  onTagClick,
  onShare,
  onToggleBookmark,
  onDelete,
}: DiscussionDetailBodyProps): JSX.Element {
  const isLiked = discussion.isLiked || discussion.userVote === "up";

  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 flex flex-col items-center bg-background/60 rounded-md p-1 border border-border/60 shrink-0 select-none">
        <button
          type="button"
          onClick={onVote}
          aria-pressed={isLiked}
          aria-label={discussion.isLiked ? "Unlike discussion" : "Like discussion"}
          title={discussion.isLiked ? "Unlike" : "Like"}
          className={cn(
            "p-1 rounded transition-all duration-150 cursor-pointer active:scale-90",
            isLiked
              ? "text-rose-500 bg-rose-50"
              : "text-text/40 hover:text-rose-500 hover:bg-rose-50/60",
          )}
        >
          {isLiked ? <HiHeart className="w-5 h-5" /> : <HiOutlineHeart className="w-5 h-5" />}
        </button>

        <span
          className={cn(
            "text-xs font-bold py-1 tabular-nums",
            discussion.isLiked ? "text-rose-500" : "text-text/70",
          )}
        >
          {discussion.likeCount ?? discussion.upvotes}
        </span>
      </div>

      <div className="flex-1 min-w-0 space-y-3">
        <h1 className="text-xl font-bold text-text leading-snug tracking-tight">
          {discussion.title}
        </h1>

        <div className="flex items-center gap-2.5 py-1">
          <Avatar
            size="sm"
            name={discussion.author.name}
            src={discussion.author.avatarUrl}
            href={`/profile/${discussion.author.id}`}
          />
          <div className="text-xs">
            <Link
              to={`/profile/${discussion.author.id}`}
              className="font-semibold text-text hover:text-primary hover:underline"
            >
              {discussion.author.name}
            </Link>
            {discussion.author.role && (
              <span className="ml-2 text-[11px] text-text/50 font-medium bg-border/40 px-1.5 py-0.5 rounded">
                {discussion.author.role}
              </span>
            )}
          </div>
        </div>

        <div className="text-sm text-text/80 whitespace-pre-wrap leading-relaxed bg-background/30 p-4 rounded-lg border border-border/50">
          {discussion.content}
        </div>

        {discussion.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {discussion.tags.map((tag) => (
              <Tag
                key={tag}
                size="sm"
                variant="neutral"
                clickable
                onClick={() => onTagClick(tag)}
                className="hover:border-primary/40 hover:text-primary transition-colors"
              >
                #{tag}
              </Tag>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-2 text-xs text-text/60 border-t border-border/40">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md hover:bg-background hover:text-text transition-colors font-medium cursor-pointer"
          >
            <HiOutlineShare className="w-4 h-4 text-text/50" />
            <span>Share</span>
          </button>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-pressed={discussion.isBookmarked}
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md transition-all duration-150 font-medium cursor-pointer active:scale-95",
              discussion.isBookmarked
                ? "text-amber-600 bg-amber-50"
                : "hover:bg-background hover:text-text",
            )}
          >
            {discussion.isBookmarked ? (
              <>
                <HiBookmark className="w-4 h-4" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <HiOutlineBookmark className="w-4 h-4 text-text/50" />
                <span>Save</span>
              </>
            )}
          </button>

          {isOwner && (
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md hover:bg-rose-50 hover:text-rose-600 transition-colors font-medium cursor-pointer ml-auto"
            >
              <HiOutlineTrash className="w-4 h-4" />
              <span>Delete</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
