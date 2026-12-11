import type { JSX } from "react";
import { FiCalendar, FiX } from "react-icons/fi";
import { formatDate } from "@/features/resources/utils/resourceFormat";

interface ResourceDetailModalHeaderProps {
  category?: string;
  createdAt?: string;
  onClose: () => void;
}

export function ResourceDetailModalHeader({
  category,
  createdAt,
  onClose,
}: ResourceDetailModalHeaderProps): JSX.Element {
  return (
    <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-border bg-slate-50/60 shrink-0">
      <div className="flex items-center gap-2">
        {category && (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
            {category}
          </span>
        )}
        {createdAt && (
          <span className="flex items-center gap-1 text-xs text-text/50">
            <FiCalendar className="w-3.5 h-3.5" />
            <span>{formatDate(createdAt)}</span>
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="p-1.5 rounded-lg text-text/40 hover:text-text hover:bg-slate-200/60 transition-colors"
        aria-label="Close dialog"
      >
        <FiX className="w-5 h-5" />
      </button>
    </div>
  );
}
