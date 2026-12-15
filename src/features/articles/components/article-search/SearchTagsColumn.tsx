import type { JSX } from "react";
import { clsx } from "clsx";
import { LuTag } from "react-icons/lu";
import { Skeleton } from "@/shared/ui";
import type { Tag } from "@/features/articles/types/tag.types";
import { isTagSelected } from "@/features/articles/utils/articleCard";

interface SearchTagsColumnProps {
  tags: Tag[];
  isLoading: boolean;
  searchQuery: string;
  selectedTag?: string;
  onSelectTag: (tagName: string) => void;
}

export function SearchTagsColumn({
  tags,
  isLoading,
  searchQuery,
  selectedTag,
  onSelectTag,
}: SearchTagsColumnProps): JSX.Element {
  return (
    <div className="p-4 sm:p-5 flex flex-col min-w-0 bg-slate-50/40">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-primary/10 text-primary">
            <LuTag className="w-4 h-4" />
          </span>
          <h3 className="text-xs sm:text-sm font-bold text-text uppercase tracking-wider">
            Popular Tags
          </h3>
        </div>
        {!isLoading && tags.length > 0 && (
          <span className="text-[11px] font-medium text-text/50 bg-white border border-border/80 px-2 py-0.5 rounded-full">
            {tags.length}
          </span>
        )}
      </div>

      <p className="text-[11px] text-text/50 mb-3">Click to filter articles by tag.</p>

      <div className="flex-1 overflow-y-auto pr-1 max-h-64 sm:max-h-80 space-y-1.5 scrollbar-thin">
        {isLoading ? (
          <div className="space-y-2 py-1">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-xl bg-white border border-border/40"
              >
                <Skeleton variant="text" width={90} height={14} />
                <Skeleton variant="rounded" width={24} height={16} />
              </div>
            ))}
          </div>
        ) : tags.length === 0 ? (
          <div className="py-8 text-center text-xs text-text/50 space-y-1">
            <p className="font-semibold text-text/70">No tags found</p>
            <p className="text-[11px]">
              {searchQuery ? `No tags matching "${searchQuery}"` : "No tags available"}
            </p>
          </div>
        ) : (
          tags.map((tag) => {
            const isTagActive = isTagSelected(tag.name, selectedTag);
            return (
              <button
                key={tag.id || tag.name}
                type="button"
                onClick={() => onSelectTag(tag.name)}
                className={clsx(
                  "w-full text-left flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-150 cursor-pointer group",
                  isTagActive
                    ? "bg-primary text-white font-semibold shadow-xs"
                    : "bg-white border border-border/70 text-text hover:border-primary/40 hover:bg-primary/5 hover:text-primary",
                )}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span
                    className={clsx(
                      "font-bold text-xs",
                      isTagActive ? "text-white" : "text-primary",
                    )}
                  >
                    #
                  </span>
                  <span className="truncate">{tag.name}</span>
                </span>

                {typeof tag.usageCount === "number" && (
                  <span
                    className={clsx(
                      "text-[10px] px-1.5 py-0.5 rounded-full shrink-0 font-medium",
                      isTagActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-text/60 group-hover:bg-primary/10 group-hover:text-primary",
                    )}
                  >
                    {tag.usageCount}
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
