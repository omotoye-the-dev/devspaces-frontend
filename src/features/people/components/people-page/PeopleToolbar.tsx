import type { JSX } from "react";
import { FiGrid, FiList } from "react-icons/fi";
import { cn } from "@/shared/lib/utils/cn";
import type { PeopleFilter, PeopleView } from "@/features/people/types/people.types";
import { PEOPLE_FILTERS } from "@/features/people/constants/people.constants";

const VIEW_OPTIONS = [
  { id: "grid" as const, icon: FiGrid },
  { id: "list" as const, icon: FiList },
];

interface PeopleToolbarProps {
  activeFilter: PeopleFilter;
  onFilterChange: (filter: PeopleFilter) => void;
  view: PeopleView;
  onViewChange: (view: PeopleView) => void;
}

export function PeopleToolbar({
  activeFilter,
  onFilterChange,
  view,
  onViewChange,
}: PeopleToolbarProps): JSX.Element {
  return (
    <section className="mb-6 rounded-xl border border-border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {PEOPLE_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => onFilterChange(filter.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                activeFilter === filter.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-text/60 hover:border-primary/30 hover:text-text",
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-full border border-border bg-background p-1">
          {VIEW_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isActive = view === option.id;

            return (
              <button
                key={option.id}
                type="button"
                aria-label={`Switch to ${option.id} view`}
                onClick={() => onViewChange(option.id)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                  isActive ? "bg-white text-primary shadow-sm" : "text-text/50 hover:text-text",
                )}
              >
                <Icon className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
