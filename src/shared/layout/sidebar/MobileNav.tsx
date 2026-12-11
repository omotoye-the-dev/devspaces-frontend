import type { JSX } from "react";
import { cn } from "@/shared/lib/utils/cn";
import { MOBILE_NAV_ITEMS } from "@/shared/lib/constants/navigation";

interface MobileNavProps {
  activeItem: string;
  isAuthenticated: boolean;
  onItemClick: (id: string) => void;
}

export function MobileNav({
  activeItem,
  isAuthenticated,
  onItemClick,
}: MobileNavProps): JSX.Element {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border flex items-center justify-around py-2 px-3 md:hidden font-inter shadow-md"
    >
      {MOBILE_NAV_ITEMS.map((item) => {
        const isActive = activeItem === item.id;
        const isWrite = item.id === "write";
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onItemClick(item.id)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 min-w-14 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer",
              isActive ? "text-primary font-semibold" : "text-text/70 hover:text-text",
            )}
          >
            <span
              className={cn(
                "flex items-center justify-center",
                isWrite && "p-1 rounded-lg border border-border/80 bg-background text-text/80",
              )}
            >
              {item.icon}
            </span>
            <span>{item.id === "profile" && !isAuthenticated ? "Log in" : item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
