import { apiClient } from "@/shared/lib/api/client";
import { ENDPOINTS } from "@/shared/lib/api/endpoints";
import { useAuthStore } from "@/store";
import type { AuthUser } from "@/features/auth/types/auth.types";
import type {
  FollowResponse,
  UserAboutApiResponse,
  UserAboutInfo,
  UserActivityApiResponse,
  UserActivityItem,
  UserActivityPage,
  UserProfile,
} from "@/features/profile/types/profile.types";

export async function getUserProfile(id?: string): Promise<UserProfile> {
  const currentAuthUser = useAuthStore.getState().user;
  const isOwn = !id || (currentAuthUser?.id && id === currentAuthUser.id);

  if (isOwn) {
    let profileData: UserProfile = {};
    try {
      const response = await apiClient.get<Record<string, unknown>>(ENDPOINTS.USER.PROFILE);
      if (response.data && typeof response.data === "object") {
        if (
          "data" in response.data &&
          response.data.data &&
          typeof response.data.data === "object"
        ) {
          profileData = response.data.data as UserProfile;
        } else if (
          "user" in response.data &&
          response.data.user &&
          typeof response.data.user === "object"
        ) {
          profileData = response.data.user as UserProfile;
        } else {
          profileData = response.data as UserProfile;
        }
      }
    } catch {
      // Ignore user profile failure and try author details
    }

    const targetAuthorId =
      id ||
      (profileData.id as string | undefined) ||
      (profileData.userId as string | undefined) ||
      currentAuthUser?.id;

    if (
      targetAuthorId &&
      (profileData.totalFollowers === undefined || profileData.totalFollowed === undefined)
    ) {
      try {
        const authorRes = await apiClient.get<Record<string, unknown>>(
          ENDPOINTS.AUTHORS.DETAIL(targetAuthorId),
        );
        let authorData: UserProfile = {};
        if (authorRes.data && typeof authorRes.data === "object") {
          if (
            "data" in authorRes.data &&
            authorRes.data.data &&
            typeof authorRes.data.data === "object"
          ) {
            authorData = authorRes.data.data as UserProfile;
          } else {
            authorData = authorRes.data as UserProfile;
          }
        }
        profileData = { ...authorData, ...profileData, ...authorData };
      } catch {
        // Author detail fallback optional
      }
    }

    if (Object.keys(profileData).length > 0) {
      const resolvedUser: AuthUser = {
        id: (profileData.id as string) || (profileData.userId as string) || currentAuthUser?.id,
        email: (profileData.email as string) || currentAuthUser?.email,
        username:
          (profileData.username as string) ||
          (profileData.userName as string) ||
          currentAuthUser?.username,
        userName:
          (profileData.userName as string) ||
          (profileData.username as string) ||
          currentAuthUser?.userName,
        firstName: (profileData.firstName as string) || currentAuthUser?.firstName,
        lastName: (profileData.lastName as string) || currentAuthUser?.lastName,
        avatarUrl:
          (profileData.avatarUrl as string) ||
          (profileData.avatar as string) ||
          (profileData.profilePictureUrl as string) ||
          currentAuthUser?.avatarUrl ||
          null,
        role: (profileData.role as string) || currentAuthUser?.role,
      };
      useAuthStore.getState().setUser(resolvedUser);
      return profileData;
    }
  }

  try {
    const response = await apiClient.get<Record<string, unknown>>(
      ENDPOINTS.AUTHORS.DETAIL(id || ""),
    );
    if (response.data && typeof response.data === "object") {
      if ("data" in response.data && response.data.data && typeof response.data.data === "object") {
        return response.data.data as UserProfile;
      }
      return response.data as UserProfile;
    }
  } catch {
    // Fallback
  }

  return { id };
}

const profileCache = new Map<string, Promise<UserProfile>>();

export async function followAuthor(authorId: string): Promise<FollowResponse> {
  const response = await apiClient.post<FollowResponse>(ENDPOINTS.AUTHORS.FOLLOW(authorId), {});
  return response.data;
}

/**
 * Fetches a user profile with deduplication and in-memory caching by user ID.
 */
export async function getUserProfileById(id: string): Promise<UserProfile> {
  if (!id) {
    throw new Error("A valid user ID is required to fetch a profile");
  }

  const existing = profileCache.get(id);
  if (existing) {
    return existing;
  }

  const request = getUserProfile(id).catch((err: unknown) => {
    // Evict failed request so subsequent attempts can retry
    profileCache.delete(id);
    throw err;
  });

  profileCache.set(id, request);
  return request;
}

function normalizeActivityItem(raw: Record<string, unknown>): UserActivityItem {
  return {
    id: String(
      raw.activityId ?? raw.id ?? `${raw.targetId ?? "activity"}-${raw.createdAt ?? Date.now()}`,
    ),
    action: typeof raw.action === "string" && raw.action.trim() ? raw.action : "Activity",
    targetType:
      typeof raw.targetType === "string" && raw.targetType.trim() ? raw.targetType : "Item",
    targetId: typeof raw.targetId === "string" ? raw.targetId : "",
    targetTitle:
      typeof raw.targetTitle === "string" && raw.targetTitle.trim() ? raw.targetTitle : "Untitled",
    targetSlug: typeof raw.targetSlug === "string" ? raw.targetSlug : undefined,
    visibility: typeof raw.visibility === "string" ? raw.visibility : undefined,
    createdAt: typeof raw.createdAt === "string" ? raw.createdAt : new Date().toISOString(),
  };
}

export async function getUserAbout(username: string): Promise<UserAboutInfo> {
  const response = await apiClient.get<UserAboutApiResponse>(ENDPOINTS.USER.ABOUT(username));
  const data = response.data?.data ?? {};

  return {
    userId: typeof data.userId === "string" ? data.userId : "",
    username: typeof data.username === "string" ? data.username : username,
    followersCount: typeof data.followersCount === "number" ? data.followersCount : 0,
    followingCount: typeof data.followingCount === "number" ? data.followingCount : 0,
  };
}

export async function getUserActivity(
  userId: string,
  params?: { page?: number; pageSize?: number },
): Promise<UserActivityPage> {
  const response = await apiClient.get<UserActivityApiResponse>(ENDPOINTS.USER.ACTIVITY(userId), {
    params,
  });

  const rawItems = Array.isArray(response.data?.data) ? response.data.data : [];
  const items = rawItems.map(normalizeActivityItem);

  return {
    items,
    pagination: response.data?.pagination ?? {
      currentPage: 1,
      pageSize: items.length,
      totalCount: items.length,
      totalPages: 1,
      hasNext: false,
      hasPrevious: false,
    },
  };
}
