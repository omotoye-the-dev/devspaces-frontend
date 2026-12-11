import type { JSX } from "react";
import { HiOutlineFire, HiOutlineUserGroup } from "react-icons/hi2";
import { LoginPrompt } from "@/features/auth/components/LoginPrompt";

interface GuestFeedPromptProps {
  activeTab: string;
}

export function GuestFeedPrompt({ activeTab }: GuestFeedPromptProps): JSX.Element {
  const isFollowing = activeTab === "Following";

  return (
    <LoginPrompt
      icon={
        isFollowing ? (
          <HiOutlineUserGroup className="w-6 h-6" />
        ) : (
          <HiOutlineFire className="w-6 h-6" />
        )
      }
      title={
        isFollowing ? "Log in to see posts from people you follow" : "Log in to see what's trending"
      }
      description={
        isFollowing
          ? "Follow developers and their latest articles will show up here."
          : "Trending posts, discussions and resources from across DevSpace."
      }
    />
  );
}
