import { NAV_ACTIVE_ROUTE_PREFIXES, NAV_ITEM_ROUTES } from "@/shared/lib/constants/navigation";

export function getActiveNavItem(pathname: string): string | undefined {
  if (pathname === "/") return "feed";
  return NAV_ACTIVE_ROUTE_PREFIXES.find(({ prefix }) => pathname.startsWith(prefix))?.itemId;
}

/** Guests who pick "profile" are sent to sign in. */
export function getNavItemRoute(itemId: string, isAuthenticated: boolean): string | undefined {
  if (itemId === "profile") return isAuthenticated ? "/profile" : "/auth/sign-in";
  return NAV_ITEM_ROUTES[itemId];
}
