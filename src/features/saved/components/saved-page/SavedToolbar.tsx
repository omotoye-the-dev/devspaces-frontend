import type { ComponentProps, JSX } from "react";
import { MdOutlineSearch, MdClear } from "react-icons/md";
import { Input, Tabs } from "@/shared/ui";
import type { SavedTab } from "@/features/saved/types/saved.types";

interface SavedToolbarProps {
  activeTab: SavedTab;
  onTabChange: (tab: SavedTab) => void;
  tabItems: ComponentProps<typeof Tabs>["items"];
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function SavedToolbar({
  activeTab,
  onTabChange,
  tabItems,
  searchQuery,
  onSearchChange,
}: SavedToolbarProps): JSX.Element {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      <Tabs
        variant="pills"
        value={activeTab}
        onChange={(id) => onTabChange(id as SavedTab)}
        items={tabItems}
      />

      <div className="relative sm:w-72 shrink-0">
        <Input
          placeholder="Search saved items"
          className="border-border focus:ring-primary pr-9 text-xs sm:text-sm"
          leftIcon={<MdOutlineSearch className="text-text/40 text-lg" />}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-text/40 hover:text-text rounded-full transition-colors"
            aria-label="Clear search query"
          >
            <MdClear className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
