import type { JSX } from "react";
import { getReadingDifficulty } from "@/features/articles/utils/articleCard";

export function DifficultyDots({ readingTime = 0 }: { readingTime?: number }): JSX.Element {
  const filled = getReadingDifficulty(readingTime);
  return (
    <span className="flex items-center gap-1" aria-label={`Difficulty: ${filled} of 4`}>
      {Array.from({ length: 4 }).map((_, i) => (
        <span
          key={i}
          className={`w-2 h-2 rounded-full transition-colors ${
            i < filled ? "bg-emerald-500" : "bg-slate-200"
          }`}
        />
      ))}
    </span>
  );
}
