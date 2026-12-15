import type { JSX } from "react";
import type { IconType } from "react-icons";
import { FiBookOpen, FiClock, FiMessageSquare } from "react-icons/fi";
import type { HistorySummary } from "@/features/history/utils/historyMappers";

interface HistorySummaryCardsProps {
  summary: HistorySummary;
}

function SummaryCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: number;
  hint: string;
  icon: IconType;
}): JSX.Element {
  return (
    <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text/45">
          {label}
        </p>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <p className="mt-4 text-3xl font-bold text-text">{value}</p>
      <p className="mt-1 text-xs text-text/50">{hint}</p>
    </div>
  );
}

export function HistorySummaryCards({ summary }: HistorySummaryCardsProps): JSX.Element {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard
        label="Total"
        value={summary.total}
        hint="Saved items in your activity timeline"
        icon={FiClock}
      />
      <SummaryCard
        label="Articles"
        value={summary.articles}
        hint="Read and visited article pages"
        icon={FiBookOpen}
      />
      <SummaryCard
        label="Resources"
        value={summary.resources}
        hint="Resource pages opened and reviewed"
        icon={FiBookOpen}
      />
      <SummaryCard
        label="Discussions"
        value={summary.discussions}
        hint="Questions and discussions visited"
        icon={FiMessageSquare}
      />
    </section>
  );
}
