import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuthStore } from "@/store";
import { toast } from "@/shared/hooks/useToast";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { followAuthor, getUserAbout, getUserActivity } from "@/features/profile/api/user.api";
import {
  formatProfileName,
  getArticleAuthorFallback,
  getFollowersStat,
  getFollowingStat,
  getProfileAvatar,
  getProfileLinks,
  getResourcesStat,
  isOwnProfileRoute,
} from "@/features/profile/utils/profileHelpers";
import { useProfileData } from "@/features/profile/hooks/useProfileData";
import { useProfileResourceActions } from "@/features/profile/hooks/useProfileResourceActions";
import type {
  ProfileTab,
  UserAboutInfo,
  UserActivityItem,
} from "@/features/profile/types/profile.types";
import type { ResourceItem } from "@/features/resources/types/resources.types";

export function useProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const currentUser = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [activeTab, setActiveTab] = useState<ProfileTab>("articles");
  const [isFollowLoading, setIsFollowLoading] = useState<boolean>(false);
  const [followersOffset, setFollowersOffset] = useState<number>(0);
  const [activities, setActivities] = useState<UserActivityItem[]>([]);
  const [activityLoadedForUserId, setActivityLoadedForUserId] = useState<string | null>(null);
  const [aboutStats, setAboutStats] = useState<UserAboutInfo | null>(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState<boolean>(false);

  const isOwnProfile = isOwnProfileRoute(id, currentUser);

  const {
    profile,
    setProfile,
    articles,
    resources,
    setResources,
    isFollowing,
    setIsFollowing,
    isLoading,
  } = useProfileData(id, isOwnProfile);

  const targetUserId =
    (profile?.id as string | undefined) || id || (isOwnProfile ? currentUser?.id : undefined);

  const isActivityLoading =
    activeTab === "activity" && Boolean(targetUserId) && activityLoadedForUserId !== targetUserId;

  useEffect(() => {
    if (activeTab !== "activity" || !targetUserId) return;
    if (activityLoadedForUserId === targetUserId) return;

    let active = true;

    getUserActivity(targetUserId)
      .then((page) => {
        if (!active) return;
        setActivities(page.items);
        setActivityLoadedForUserId(targetUserId);
      })
      .catch((err: unknown) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load activity"));
          setActivityLoadedForUserId(targetUserId);
        }
      });

    return () => {
      active = false;
    };
  }, [activeTab, targetUserId, activityLoadedForUserId]);

  const visibleActivities = useMemo(
    () => activities.filter((item) => isOwnProfile || item.visibility !== "Private"),
    [activities, isOwnProfile],
  );

  const articleAuthor = getArticleAuthorFallback(articles[0]);

  const username =
    (profile?.userName as string | undefined) ||
    (profile?.username as string | undefined) ||
    (isOwnProfile ? currentUser?.username : articleAuthor.userName) ||
    undefined;

  useEffect(() => {
    if (!username) return;

    let active = true;

    getUserAbout(username)
      .then((info) => {
        if (active) setAboutStats(info);
      })
      .catch(() => {
        if (active) setAboutStats(null);
      });

    return () => {
      active = false;
    };
  }, [username]);

  const activeAboutStats = username ? aboutStats : null;

  const defaultName = isOwnProfile
    ? currentUser?.username
    : articleAuthor.name || articleAuthor.userName;
  const displayName = formatProfileName(profile, defaultName || username || "");
  const bio = (profile?.bio as string | undefined) || "";
  const avatarUrl =
    getProfileAvatar(profile) || (isOwnProfile ? undefined : articleAuthor.avatarUrl);
  const location = (profile?.location as string | undefined) || "";
  const links = getProfileLinks(profile);

  const followersCount = Math.max(
    0,
    (activeAboutStats?.followersCount ?? getFollowersStat(profile)) + followersOffset,
  );
  const followingCount = activeAboutStats?.followingCount ?? getFollowingStat(profile);
  const articlesCount = articles.length;
  const resourcesCount = resources.length > 0 ? resources.length : getResourcesStat(profile);

  const resourceActions = useProfileResourceActions(resources, setResources);

  const handleResourceClick = (cardItem: ResourceItem): void => {
    if (isOwnProfile) {
      navigate(`/resources/${cardItem.id}/edit`);
    } else {
      navigate(`/resources/${cardItem.id}`);
    }
  };

  const handleFollowToggle = async (): Promise<void> => {
    const targetId = id || (profile?.id as string | undefined);
    if (!targetId || isFollowLoading) return;

    if (!isAuthenticated && !currentUser) {
      toast.info("Please log in to follow authors");
      return;
    }

    if (currentUser?.id && targetId === currentUser.id) {
      toast.info("You cannot follow yourself");
      return;
    }

    const previousState = isFollowing;
    const nextState = !previousState;
    const offsetDelta = nextState ? 1 : -1;

    setIsFollowing(nextState);
    setFollowersOffset((prev) => prev + offsetDelta);
    setIsFollowLoading(true);

    try {
      const res = await followAuthor(targetId);
      if (res && typeof res.isFollowing === "boolean") {
        setIsFollowing(res.isFollowing);
      }
      if (nextState) {
        toast.success(`You are now following ${displayName}`);
      } else {
        toast.info(`Unfollowed ${displayName}`);
      }
    } catch (err: unknown) {
      setIsFollowing(previousState);
      setFollowersOffset((prev) => prev - offsetDelta);
      toast.error(getApiErrorMessage(err) || "Failed to update follow status");
    } finally {
      setIsFollowLoading(false);
    }
  };

  const handleShare = async (): Promise<void> => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Profile link copied to clipboard!");
      } else {
        toast.info("Sharing not supported in this browser");
      }
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const handleMessage = (): void => {
    toast.info(`Starting conversation with ${displayName}...`);
  };

  return {
    activeTab,
    setActiveTab,
    isEditProfileOpen,
    setIsEditProfileOpen,
    isOwnProfile,
    isLoading,
    profile,
    setProfile,
    articles,
    resources,
    isFollowing,
    isFollowLoading,
    isActivityLoading,
    visibleActivities,
    username,
    displayName,
    bio,
    avatarUrl,
    location,
    links,
    followersCount,
    followingCount,
    articlesCount,
    resourcesCount,
    resourceActions,
    handleResourceClick,
    handleFollowToggle,
    handleShare,
    handleMessage,
  };
}
