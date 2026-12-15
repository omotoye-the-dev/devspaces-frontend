import type { JSX } from "react";
import type { ArticleStatusLabel } from "@/features/articles/utils/articleCard";

interface ArticleStatusBadgeProps {
  status: ArticleStatusLabel;
  /** Extra classes for size: the grid card uses smaller text than the feed row. */
  className: string;
}

export function ArticleStatusBadge({ status, className }: ArticleStatusBadgeProps): JSX.Element {
  const isPublished = status === "published";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${className} font-semibold border ${
        isPublished
          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
          : "bg-amber-50 text-amber-700 border-amber-200"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isPublished ? "bg-emerald-500" : "bg-amber-500"}`}
      />
      {isPublished ? "Published" : "Draft"}
    </span>
  );
}
