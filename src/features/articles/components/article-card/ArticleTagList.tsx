import type { JSX } from "react";
import { clsx } from "clsx";
import { isTagSelected } from "@/features/articles/utils/articleCard";

interface ArticleTagListProps {
  tags: string[];
  selectedTag?: string;
  onTagClick?: (tag: string) => void;
  className: string;
  tagClassName: string;
  unselectedClassName: string;
}

export function ArticleTagList({
  tags,
  selectedTag,
  onTagClick,
  className,
  tagClassName,
  unselectedClassName,
}: ArticleTagListProps): JSX.Element {
  return (
    <div className={className}>
      {tags.map((tag) => (
        <span
          key={tag}
          onClick={
            onTagClick
              ? (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onTagClick(tag);
                }
              : undefined
          }
          className={clsx(
            tagClassName,
            isTagSelected(tag, selectedTag)
              ? "bg-primary text-white border border-primary shadow-glow-primary ring-2 ring-primary/60 scale-105 font-semibold"
              : unselectedClassName,
            onTagClick && "cursor-pointer",
          )}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
