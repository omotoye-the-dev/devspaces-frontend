import type { JSX } from "react";
import { cn } from "@/shared/lib/utils/cn";
import type {
  LeaderboardCategory,
  LeaderboardCategoryKey,
} from "@/features/leaderboard/types/leaderboard.types";
import { LEADERBOARD_CATEGORY_OPTIONS } from "@/features/leaderboard/constants/leaderboard.constants";

interface LeaderboardCategoryBarProps {
  activeCategory: LeaderboardCategoryKey;
  onCategoryChange: (category: LeaderboardCategoryKey) => void;
  category: LeaderboardCategory;
}

export function LeaderboardCategoryBar({
  activeCategory,
  onCategoryChange,
  category,
}: LeaderboardCategoryBarProps): JSX.Element {
  return (
    <section className="mb-6 rounded-xl border border-border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {LEADERBOARD_CATEGORY_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onCategoryChange(option.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                activeCategory === option.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-text/60 hover:border-primary/30 hover:text-text",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="text-xs font-medium uppercase tracking-[0.18em] text-text/45">
          {category.categoryName}
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-text/60">{category.description}</p>
    </section>
  );
}
