import type { JSX } from "react";
import { useNavigate } from "react-router-dom";
import { useHistoryPage } from "@/features/history/hooks/useHistoryPage";
import { HistorySummaryCards } from "@/features/history/components/history-page/HistorySummaryCards";
import { HistoryToolbar } from "@/features/history/components/history-page/HistoryToolbar";
import { HistorySkeleton } from "@/features/history/components/history-page/HistorySkeleton";
import { HistoryEntryCard } from "@/features/history/components/history-page/HistoryEntryCard";

export default function HistoryPage(): JSX.Element {
  const navigate = useNavigate();
  const { filter, setFilter, search, setSearch, isLoading, visibleEntries, summary } =
    useHistoryPage();

  return (
    <div className="min-h-screen w-full bg-background text-text">
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary/70">
              Activity
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-text">History</h1>
          </div>
        </header>

        <HistorySummaryCards summary={summary} />

        <HistoryToolbar
          filter={filter}
          onFilterChange={setFilter}
          search={search}
          onSearchChange={setSearch}
        />

        <section className="mt-6 space-y-4">
          {isLoading ? (
            <HistorySkeleton />
          ) : visibleEntries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-white p-8 text-center">
              <p className="text-base font-semibold text-text">No matching history yet</p>
              <p className="mt-1 text-sm text-text/50">
                Open some articles or resources to populate your timeline.
              </p>
            </div>
          ) : (
            visibleEntries.map((entry) => (
              <HistoryEntryCard key={entry.id} entry={entry} onOpen={navigate} />
            ))
          )}
        </section>
      </div>
    </div>
  );
}
