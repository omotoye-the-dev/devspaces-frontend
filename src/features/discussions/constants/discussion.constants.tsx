import type { JSX } from "react";
import {
  HiOutlineArrowTrendingUp,
  HiOutlineClock,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import type { DiscussionSortOption } from "@/features/discussions/types/discussions.types";

export const DISCUSSION_SORT_OPTIONS: Array<{
  id: DiscussionSortOption;
  label: string;
  icon: JSX.Element;
}> = [
  {
    id: "trending",
    label: "Trending",
    icon: <HiOutlineArrowTrendingUp className="w-4 h-4" />,
  },
  {
    id: "latest",
    label: "Latest",
    icon: <HiOutlineClock className="w-4 h-4" />,
  },
  {
    id: "most_answered",
    label: "Most Answered",
    icon: <HiOutlineChatBubbleLeftRight className="w-4 h-4" />,
  },
];

export const SUGGESTED_TAGS_LIMIT = 8;

export const DELETE_DISCUSSION_CONFIRM = {
  title: "Delete this discussion?",
  description: "This action cannot be undone.",
  confirmLabel: "Delete",
  variant: "danger",
} as const;

export const DELETE_REPLY_CONFIRM = {
  ...DELETE_DISCUSSION_CONFIRM,
  title: "Delete this reply?",
} as const;
