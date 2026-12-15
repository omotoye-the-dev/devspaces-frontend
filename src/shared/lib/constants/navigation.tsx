import {
  HiHome,
  HiOutlineBookmark,
  HiOutlineClock,
  HiOutlineChatBubbleLeftRight,
  HiOutlineUserGroup,
  HiOutlineTrophy,
  HiOutlineGlobeAlt,
  HiOutlinePencilSquare,
  HiOutlineUser,
} from "react-icons/hi2";
import type { NavItem } from "@/shared/types/navigation.types";

export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: "feed", label: "Feed", icon: <HiHome className="w-4.5 h-4.5" /> },

  { id: "bookmarks", label: "Saved", icon: <HiOutlineBookmark className="w-4.5 h-4.5" /> },
  { id: "history", label: "History", icon: <HiOutlineClock className="w-4.5 h-4.5" /> },
  { id: "explore", label: "Explore", icon: <HiOutlineGlobeAlt className="w-4.5 h-4.5" /> },
];

export const COMMUNITY_NAV_ITEMS: NavItem[] = [
  {
    id: "discussions",
    label: "Discussions",
    icon: <HiOutlineChatBubbleLeftRight className="w-4.5 h-4.5" />,
  },
  { id: "people", label: "People", icon: <HiOutlineUserGroup className="w-4.5 h-4.5" /> },
  { id: "leaderboard", label: "Leaderboard", icon: <HiOutlineTrophy className="w-4.5 h-4.5" /> },
];

export const MOBILE_NAV_ITEMS: NavItem[] = [
  { id: "feed", label: "Feed", icon: <HiHome className="w-5 h-5" /> },
  { id: "write", label: "Write", icon: <HiOutlinePencilSquare className="w-5 h-5" /> },
  { id: "saved", label: "Saved", icon: <HiOutlineBookmark className="w-5 h-5" /> },
  { id: "profile", label: "Profile", icon: <HiOutlineUser className="w-5 h-5" /> },
];

export const SIDEBAR_POPULAR_TAGS_LIMIT = 5;

/** Checked in order; the first prefix the path starts with picks the highlighted nav item. */
export const NAV_ACTIVE_ROUTE_PREFIXES: { prefix: string; itemId: string }[] = [
  { prefix: "/articles", itemId: "explore" },
  { prefix: "/discussions", itemId: "discussions" },
  { prefix: "/people", itemId: "people" },
  { prefix: "/leaderboard", itemId: "leaderboard" },
  { prefix: "/profile", itemId: "profile" },
  { prefix: "/resources", itemId: "resources" },
  { prefix: "/saved", itemId: "bookmarks" },
];

export const NAV_ITEM_ROUTES: Record<string, string> = {
  feed: "/",
  Feed: "/",
  home: "/",
  explore: "/articles",
  discussions: "/discussions",
  people: "/people",
  leaderboard: "/leaderboard",
  resources: "/resources",
  history: "/history",
  write: "/articles/new",
  saved: "/saved",
  bookmarks: "/saved",
};
