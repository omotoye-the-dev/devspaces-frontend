import type { JSX } from "react";
import { FiSearch } from "react-icons/fi";

interface LeaderboardHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export function LeaderboardHeader({ search, onSearchChange }: LeaderboardHeaderProps): JSX.Element {
  return (
    <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary/70">
          Community
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-text">Leaderboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Search leaderboard</span>
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/40" />
          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search members"
            className="w-full rounded-lg border border-border bg-white py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-text/40 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/10"
          />
        </label>
      </div>
    </header>
  );
}
