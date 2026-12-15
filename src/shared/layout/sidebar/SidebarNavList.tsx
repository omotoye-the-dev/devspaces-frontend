import type { JSX } from "react";
import { cn } from "@/shared/lib/utils/cn";
import type { NavItem } from "@/shared/types/navigation.types";

interface SidebarNavListProps {
  label: string;
  items: NavItem[];
  activeItem: string;
  isExpanded: boolean;
  onItemClick: (id: string) => void;
  className: string;
}

export function SidebarNavList({
  label,
  items,
  activeItem,
  isExpanded,
  onItemClick,
  className,
}: SidebarNavListProps): JSX.Element {
  return (
    <nav aria-label={label} className={className}>
      {items.map((item) => {
        const isActive = activeItem === item.id;
        return (
          <button
            key={item.id}
            type="button"
            title={!isExpanded ? item.label : undefined}
            onClick={() => onItemClick(item.id)}
            className={cn(
              "flex items-center rounded-lg text-[13px] transition-colors duration-150 cursor-pointer",
              isExpanded ? "w-full gap-2.5 px-3 py-1.5" : "justify-center p-2.5 w-full",
              isActive
                ? "bg-primary/10 text-primary font-semibold"
                : "text-text/70 hover:bg-border/40 hover:text-text font-medium",
            )}
          >
            <span className={cn("shrink-0", isActive ? "text-primary" : "text-text/50")}>
              {item.icon}
            </span>
            {isExpanded && <span className="truncate whitespace-nowrap">{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}
