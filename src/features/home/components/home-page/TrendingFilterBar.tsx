import type { JSX } from "react";
import { TRENDING_FILTERS } from "@/features/home/constants/home.constants";
import type { TrendingFilter } from "@/features/home/types/home.types";

interface TrendingFilterBarProps {
  value: TrendingFilter;
  onChange: (filter: TrendingFilter) => void;
}

export function TrendingFilterBar({ value, onChange }: TrendingFilterBarProps): JSX.Element {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
      {TRENDING_FILTERS.map(({ label, icon }) => (
        <button
          key={label}
          type="button"
          onClick={() => onChange(label)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all duration-150 cursor-pointer border ${value === label ? "bg-primary text-white border-primary shadow-sm" : "bg-white text-text/60 border-border hover:border-primary/40 hover:text-text"}`}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  );
}
