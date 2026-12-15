import type { JSX, MouseEvent } from "react";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";
import { cn } from "@/shared/lib/utils/cn";

interface SidebarHeaderProps {
  isExpanded: boolean;
  isCollapsed: boolean;
  isHovered: boolean;
  onToggleCollapse: (e: MouseEvent<HTMLButtonElement>) => void;
}

export function SidebarHeader({
  isExpanded,
  isCollapsed,
  isHovered,
  onToggleCollapse,
}: SidebarHeaderProps): JSX.Element {
  const toggleLabel = !isCollapsed
    ? "Collapse sidebar"
    : isHovered
      ? "Pin sidebar open"
      : "Expand sidebar";

  return (
    <div
      className={cn(
        "flex items-center pb-2 mb-1 border-b border-border/60 transition-colors",
        isExpanded ? "justify-between px-1" : "justify-center w-full",
      )}
    >
      {isExpanded && (
        <span className="text-[11px] font-extrabold text-text/40 uppercase tracking-wider truncate">
          Menu
        </span>
      )}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-label={toggleLabel}
        title={toggleLabel}
        className="p-1.5 rounded-lg text-text/60 hover:text-text hover:bg-border/50 transition-colors cursor-pointer shrink-0"
      >
        {!isCollapsed ? (
          <HiOutlineChevronLeft className="w-4 h-4" />
        ) : (
          <HiOutlineChevronRight className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
