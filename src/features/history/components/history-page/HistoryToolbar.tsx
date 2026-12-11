import type { JSX } from "react";
import { FiSearch } from "react-icons/fi";
import { cn } from "@/shared/lib/utils/cn";
import type { HistoryFilter } from "@/features/history/types/history.types";
import { HISTORY_FILTERS } from "@/features/history/constants/history.constants";

interface HistoryToolbarProps {
  filter: HistoryFilter;
  onFilterChange: (filter: HistoryFilter) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export function HistoryToolbar({
  filter,
  onFilterChange,
  search,
  onSearchChange,
}: HistoryToolbarProps): JSX.Element {
  return (
    <section className="mt-6 rounded-xl border border-border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {HISTORY_FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onFilterChange(option.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === option.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-text/60 hover:border-primary/30 hover:text-text",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Search history</span>
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/40" />
          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search history"
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-text/40 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/10"
          />
        </label>
      </div>
    </section>
  );
}
