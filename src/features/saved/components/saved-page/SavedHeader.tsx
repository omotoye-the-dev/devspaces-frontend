import type { JSX } from "react";

interface SavedHeaderProps {
  totalCount: number;
}

export function SavedHeader({ totalCount }: SavedHeaderProps): JSX.Element {
  return (
    <header className="space-y-1">
      <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-primary">
        Library
      </span>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text tracking-tight">
        Saved
      </h1>
      <p className="text-xs sm:text-sm text-text/60">
        {totalCount} {totalCount === 1 ? "item" : "items"} across articles, resources and
        discussions
      </p>
    </header>
  );
}
