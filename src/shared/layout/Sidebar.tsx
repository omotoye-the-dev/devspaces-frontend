import type { JSX } from "react";
import { cn } from "@/shared/lib/utils/cn";
import { useSidebarState } from "@/shared/hooks/useSidebarState";
import { MAIN_NAV_ITEMS, COMMUNITY_NAV_ITEMS } from "@/shared/lib/constants/navigation";
import { SidebarSkeleton } from "./sidebar/SidebarSkeleton";
import { SidebarHeader } from "./sidebar/SidebarHeader";
import { SidebarNavList } from "./sidebar/SidebarNavList";
import { SidebarPopularTags } from "./sidebar/SidebarPopularTags";
import { SidebarAuthButton } from "./sidebar/SidebarAuthButton";
import { MobileNav } from "./sidebar/MobileNav";
export { SidebarSkeleton };

export interface SidebarProps {
  className?: string;
  activeItem?: string;
  onSelect?: (itemId: string) => void;
  isLoading?: boolean;
  defaultCollapsed?: boolean;
}

export function Sidebar({
  className,
  activeItem,
  onSelect,
  isLoading = false,
  defaultCollapsed = false,
}: SidebarProps): JSX.Element {
  const sidebar = useSidebarState({ activeItem, onSelect, defaultCollapsed });
  const { isExpanded, currentActive } = sidebar;

  if (isLoading) {
    return <SidebarSkeleton className={className} />;
  }

  return (
    <>
      <aside
        onMouseEnter={sidebar.onMouseEnter}
        onMouseLeave={sidebar.onMouseLeave}
        className={cn(
          "hidden md:flex bg-white border-r border-border flex-col justify-between h-full max-h-screen shrink-0 overflow-y-auto overflow-x-hidden font-inter select-none transition-all duration-300 ease-in-out hover-scrollbar",
          isExpanded ? "w-60 p-3" : "w-16 p-2 items-center",
          className,
        )}
      >
        <div className="flex flex-col min-h-full justify-between w-full">
          <div className="w-full space-y-1">
            <SidebarHeader
              isExpanded={isExpanded}
              isCollapsed={sidebar.isCollapsed}
              isHovered={sidebar.isHovered}
              onToggleCollapse={sidebar.handleToggleCollapse}
            />

            <SidebarNavList
              label="Main Navigation"
              items={MAIN_NAV_ITEMS}
              activeItem={currentActive}
              isExpanded={isExpanded}
              onItemClick={sidebar.handleItemClick}
              className="space-y-0.5 w-full"
            />

            <div className="my-2 border-t border-border w-full" />

            <div className="space-y-0.5 w-full">
              {isExpanded && (
                <span className="px-3 text-[10px] font-bold tracking-wider text-text/40 uppercase block mb-1 truncate whitespace-nowrap">
                  Community
                </span>
              )}
              <SidebarNavList
                label="Community Navigation"
                items={COMMUNITY_NAV_ITEMS}
                activeItem={currentActive}
                isExpanded={isExpanded}
                onItemClick={sidebar.handleItemClick}
                className="space-y-0.5"
              />
            </div>

            {isExpanded && (
              <SidebarPopularTags
                tags={sidebar.popularTags}
                isLoading={sidebar.isTagsLoading}
                onTagClick={sidebar.handleTagClick}
              />
            )}
          </div>

          <SidebarAuthButton
            isAuthenticated={sidebar.isAuthenticated}
            isExpanded={isExpanded}
            onLogout={sidebar.handleLogout}
            onLogin={sidebar.handleLogin}
          />
        </div>
      </aside>

      <MobileNav
        activeItem={currentActive}
        isAuthenticated={sidebar.isAuthenticated}
        onItemClick={sidebar.handleItemClick}
      />
    </>
  );
}

export default Sidebar;
