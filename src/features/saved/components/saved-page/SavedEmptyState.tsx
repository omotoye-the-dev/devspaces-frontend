import type { JSX } from "react";
import { FiBookmark, FiMessageSquare } from "react-icons/fi";
import { EmptyState } from "@/shared/ui";
import type { SavedTab } from "@/features/saved/types/saved.types";

interface SavedEmptyStateProps {
  activeTab: SavedTab;
  search: string;
}

export function SavedEmptyState({ activeTab, search }: SavedEmptyStateProps): JSX.Element {
  return (
    <EmptyState
      size="lg"
      bordered
      icon={
        activeTab === "discussions" ? (
          <FiMessageSquare className="w-8 h-8 text-primary" />
        ) : (
          <FiBookmark className="w-8 h-8 text-primary" />
        )
      }
      title={search ? "No matching saved items" : "Nothing saved yet"}
      description={
        search
          ? `No saved items match "${search}". Try a different search.`
          : "Bookmark articles, resources and discussions to find them here later."
      }
      className="py-16 sm:py-20 bg-white"
    />
  );
}
