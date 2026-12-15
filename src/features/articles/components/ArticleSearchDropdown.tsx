import { useEffect, useRef, type JSX } from "react";
import type { TrendingPost } from "@/features/articles/api/articleApi";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import { useArticleSearchSuggestions } from "@/features/articles/hooks/useArticleSearchSuggestions";
import { SearchTagsColumn } from "@/features/articles/components/article-search/SearchTagsColumn";
import { TrendingTopicsColumn } from "@/features/articles/components/article-search/TrendingTopicsColumn";

export interface ArticleSearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  selectedTag?: string;
  onSelectTag: (tagName: string) => void;
  onSelectTopic: (topic: TrendingPost) => void;
}

export function ArticleSearchDropdown({
  isOpen,
  onClose,
  searchQuery,
  selectedTag,
  onSelectTag,
  onSelectTopic,
}: ArticleSearchDropdownProps): JSX.Element | null {
  const containerRef = useRef<HTMLDivElement>(null);
  const suggestions = useArticleSearchSuggestions(isOpen, searchQuery);

  useClickOutside(containerRef, isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Search suggestions"
      className="absolute left-0 top-full mt-2 w-full md:w-170 bg-white border border-border/80 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in-50 slide-in-from-top-2 duration-150"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border/70 max-h-115">
        <SearchTagsColumn
          tags={suggestions.filteredTags}
          isLoading={suggestions.isTagsLoading}
          searchQuery={searchQuery}
          selectedTag={selectedTag}
          onSelectTag={onSelectTag}
        />
        <TrendingTopicsColumn
          topics={suggestions.filteredTrending}
          isLoading={suggestions.isTrendingLoading}
          searchQuery={searchQuery}
          onSelectTopic={onSelectTopic}
        />
      </div>

      <div className="px-4 py-2.5 bg-slate-50 border-t border-border/60 flex items-center justify-between text-[11px] text-text/50">
        <span>
          Tip: Press{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-white border border-border text-[10px] font-mono text-text/70">
            Esc
          </kbd>{" "}
          to close
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-text/60 hover:text-text font-medium cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default ArticleSearchDropdown;
