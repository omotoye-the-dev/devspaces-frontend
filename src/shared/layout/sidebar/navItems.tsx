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
