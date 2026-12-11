import type { JSX } from "react";
import { FiArrowDown, FiArrowUp, FiBookmark } from "react-icons/fi";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { ResourceDetail } from "@/features/resources/types/resources.types";

interface ResourceDetailModalFooterProps {
  detail: ResourceDetail | null;
  onUpvote: () => void;
  onDownvote: () => void;
  onSave: () => void;
  onClose: () => void;
}

export function ResourceDetailModalFooter({
  detail,
  onUpvote,
  onDownvote,
  onSave,
  onClose,
}: ResourceDetailModalFooterProps): JSX.Element {
  return (
    <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-t border-border bg-slate-50/60 shrink-0">
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center rounded-lg border border-border bg-white shadow-2xs overflow-hidden">
          <button
            type="button"
            onClick={onUpvote}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all",
              detail?.isUpvotedByMe
                ? "bg-primary text-white"
                : "bg-white text-text/80 hover:text-primary hover:bg-slate-50",
            )}
            aria-label={`Upvote (${detail?.upvoteCount ?? 0})`}
            title={detail?.isDownvotedByMe ? "Remove downvote first before upvoting" : undefined}
          >
            <FiArrowUp className="w-3.5 h-3.5" />
            <span>Upvote ({detail?.upvoteCount ?? 0})</span>
          </button>

          <div className="w-px h-4 bg-border/80" />

          <button
            type="button"
            onClick={onDownvote}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all",
              detail?.isDownvotedByMe
                ? "bg-rose-600 text-white"
                : "bg-white text-text/50 hover:text-rose-600 hover:bg-slate-50",
            )}
            aria-label={`Downvote (${detail?.downvoteCount ?? 0})`}
            title={detail?.isUpvotedByMe ? "Remove upvote first before downvoting" : undefined}
          >
            <FiArrowDown className="w-3.5 h-3.5" />
            <span>Downvote ({detail?.downvoteCount ?? 0})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onSave}
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all shadow-2xs",
            detail?.isSavedByMe
              ? "bg-primary/10 text-primary border-primary/30"
              : "bg-white border-border text-text/70 hover:text-text hover:bg-slate-50",
          )}
        >
          <FiBookmark className={cn("w-3.5 h-3.5", detail?.isSavedByMe && "fill-primary")} />
          <span>{detail?.isSavedByMe ? "Saved" : "Save"}</span>
        </button>
      </div>

      <Button variant="ghost" size="sm" onClick={onClose} className="text-xs">
        Close
      </Button>
    </div>
  );
}
