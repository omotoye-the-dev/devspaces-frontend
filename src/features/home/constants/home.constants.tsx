import type { JSX } from "react";
import { HiOutlineFire } from "react-icons/hi2";
import { LuFileText, LuMessageSquare, LuPackage } from "react-icons/lu";
import type { TrendingFilter } from "@/features/home/types/home.types";

export const PAGE_SIZE = 10;
export const TRENDING_FILTERS: { label: TrendingFilter; icon: JSX.Element }[] = [
  { label: "All", icon: <HiOutlineFire className="w-3.5 h-3.5" /> },
  { label: "Posts", icon: <LuFileText className="w-3.5 h-3.5" /> },
  { label: "Discussions", icon: <LuMessageSquare className="w-3.5 h-3.5" /> },
  { label: "Resources", icon: <LuPackage className="w-3.5 h-3.5" /> },
];

export const SIDEBAR_TRENDING_LIMIT = 5;
export const FEED_ARTICLE_DESCRIPTION_LENGTH = 140;
export const TRENDING_POST_EXCERPT_LENGTH = 160;
export const TRENDING_DISCUSSION_PREVIEW_LENGTH = 200;
export const TRENDING_RESOURCE_DESCRIPTION_LENGTH = 160;

export const DEFAULT_FEED_TAB = "For You";
/** Tabs whose endpoints need a session. */
export const AUTH_ONLY_FEED_TABS = ["Following", "Trending"];
export const FEED_SCROLL_ROOT_MARGIN = "200px";
export const TRENDING_SCROLL_ROOT_MARGIN = "250px";
