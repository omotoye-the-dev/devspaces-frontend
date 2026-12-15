import type { JSX } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Tag } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { HistoryEntry } from "@/features/history/types/history.types";

interface HistoryEntryCardProps {
  entry: HistoryEntry;
  onOpen: (route: string) => void;
}

export function HistoryEntryCard({ entry, onOpen }: HistoryEntryCardProps): JSX.Element {
  return (
    <button
      type="button"
      onClick={() => onOpen(entry.route)}
      className="group flex w-full items-start gap-3 rounded-xl border border-border bg-white p-4 text-left shadow-sm transition-all duration-200 hover:border-primary/30 hover:shadow-md"
    >
      <div className={cn("mt-1 h-12 w-1.5 rounded-full", entry.accent)} />

      <div className="flex-1 min-w-0">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-background px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-text/50">
              {entry.type}
            </span>
            <span className="text-[11px] font-medium text-text/45">{entry.timeLabel}</span>
          </div>

          <div className="flex items-center gap-2 text-text/50">
            <span className="text-[11px] font-medium">{entry.author}</span>
          </div>
        </div>

        <div className="mt-2 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-text transition-colors group-hover:text-primary">
              {entry.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-text/60">{entry.description}</p>
          </div>

          <div className="hidden shrink-0 sm:flex">
            <FiArrowRight className="h-4 w-4 text-text/40 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Tag variant="neutral" size="sm">
            {entry.category}
          </Tag>
        </div>
      </div>
    </button>
  );
}
