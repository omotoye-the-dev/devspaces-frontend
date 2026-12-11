import type { JSX } from "react";
import { FiHash } from "react-icons/fi";
import { Skeleton } from "@/shared/ui";
import type { Tag } from "@/features/articles/types/tag.types";
import { SIDEBAR_POPULAR_TAGS_LIMIT } from "@/shared/lib/constants/navigation";

interface SidebarPopularTagsProps {
  tags: Tag[];
  isLoading: boolean;
  onTagClick: (tag: Tag) => void;
}

export function SidebarPopularTags({
  tags,
  isLoading,
  onTagClick,
}: SidebarPopularTagsProps): JSX.Element {
  return (
    <div className="space-y-0.5 w-full pt-2">
      <span className="px-3 text-[10px] font-bold tracking-wider text-text/40 uppercase block mb-1 truncate whitespace-nowrap">
        Popular Tags
      </span>
      {isLoading ? (
        <div className="space-y-2 px-3 py-1">
          {Array.from({ length: SIDEBAR_POPULAR_TAGS_LIMIT }).map((_, i) => (
            <Skeleton key={i} variant="text" width={`${55 + (i % 3) * 15}%`} height={14} />
          ))}
        </div>
      ) : tags.length > 0 ? (
        <nav aria-label="Popular Tags" className="space-y-0.5">
          {tags.map((tag) => (
            <button
              key={tag.id || tag.slug || tag.name}
              type="button"
              onClick={() => onTagClick(tag)}
              className="flex items-center w-full gap-2.5 px-3 py-1 rounded-lg text-[13px] text-text/70 hover:bg-border/40 hover:text-text font-medium transition-colors duration-150 cursor-pointer"
            >
              <FiHash className="w-3.5 h-3.5 text-text/40 shrink-0" />
              <span className="truncate whitespace-nowrap flex-1 text-left">{tag.name}</span>
              {typeof tag.usageCount === "number" && (
                <span className="text-[11px] text-text/40 shrink-0">{tag.usageCount}</span>
              )}
            </button>
          ))}
        </nav>
      ) : (
        <p className="px-3 text-[11px] text-text/40">No tags yet</p>
      )}
    </div>
  );
}
