import type { JSX } from "react";

interface LeaderboardEmptyStateProps {
  categoryName: string;
}

export function LeaderboardEmptyState({ categoryName }: LeaderboardEmptyStateProps): JSX.Element {
  return (
    <section className="rounded-xl border border-dashed border-border bg-white p-8 text-center">
      <p className="text-base font-semibold text-text">No contributors yet</p>
      <p className="mt-1 text-sm text-text/50">
        {categoryName} rankings will appear here once community activity starts coming in.
      </p>
    </section>
  );
}
