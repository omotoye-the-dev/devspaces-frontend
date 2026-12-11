import type { Article } from "@/features/articles/api/articleApi";
import type { AuthUser } from "@/features/auth/types/auth.types";
import type {
  ProfileLinks,
  UserActivityItem,
  UserProfile,
} from "@/features/profile/types/profile.types";

export function describeActivity(item: UserActivityItem): string {
  const type = item.targetType.toLowerCase();
  const article = type === "article" || type === "post";
  const typeLabel = article
    ? "article"
    : type === "resource"
      ? "resource"
      : type === "discussion"
        ? "discussion"
        : type;
  const articleIndicator = article ? "an" : "a";

  switch (item.action) {
    case "Read":
      return `Viewed ${articleIndicator} ${typeLabel}`;
    case "Liked":
      return `Liked ${articleIndicator} ${typeLabel}`;
    case "Saved":
      return `Saved ${articleIndicator} ${typeLabel}`;
    case "Commented":
      return `Commented on ${articleIndicator} ${typeLabel}`;
    case "Published":
      return `Published a new ${typeLabel}`;
    default:
      return `${item.action} ${articleIndicator} ${typeLabel}`;
  }
}

export function getActivityLink(item: UserActivityItem): string | undefined {
  if (!item.targetId) return undefined;
  const type = item.targetType.toLowerCase();
  if (type === "article" || type === "post") return `/articles/${item.targetId}`;
  if (type === "resource") return `/resources/${item.targetId}`;
  return undefined;
}

/** Returns the first candidate that is (or parses as) a number, else 0. */
export function getStatNumber(...candidates: unknown[]): number {
  for (const val of candidates) {
    if (typeof val === "number" && !isNaN(val)) return val;
    if (typeof val === "string" && val.trim() !== "") {
      const parsed = parseInt(val, 10);
      if (!isNaN(parsed)) return parsed;
    }
  }
  return 0;
}

export function formatProfileName(
  profile?: UserProfile | null,
  fallback = "DevSpace Author",
): string {
  if (!profile) return fallback;
  const p = profile as Record<string, unknown>;
  const fullName = [
    profile.firstName || (p.FirstName as string | undefined),
    profile.lastName || (p.LastName as string | undefined),
  ]
    .filter(Boolean)
    .join(" ")
    .trim();
  if (fullName) return fullName;
  if (typeof profile.fullName === "string" && profile.fullName.trim())
    return profile.fullName.trim();
  if (typeof p.FullName === "string" && p.FullName.trim()) return p.FullName.trim();
  if (typeof profile.name === "string" && profile.name.trim()) return profile.name.trim();
  if (typeof p.Name === "string" && p.Name.trim()) return p.Name.trim();
  if (typeof profile.userName === "string" && profile.userName.trim())
    return profile.userName.trim();
  if (typeof p.UserName === "string" && p.UserName.trim()) return p.UserName.trim();
  if (typeof profile.username === "string" && profile.username.trim())
    return profile.username.trim();
  if (typeof p.Username === "string" && p.Username.trim()) return p.Username.trim();
  return fallback;
}

export function getProfileAvatar(profile?: UserProfile | null): string | undefined {
  if (!profile) return undefined;
  const p = profile as Record<string, unknown>;
  const value =
    profile.avatarUrl ||
    profile.avatar ||
    profile.profilePictureUrl ||
    p.AvatarUrl ||
    p.Avatar ||
    p.ProfilePictureUrl;
  return typeof value === "string" && value.trim() ? value : undefined;
}

export function getProfileRole(profile?: UserProfile | null): string | undefined {
  if (!profile) return undefined;
  return typeof profile.role === "string" && profile.role.trim().length > 0
    ? profile.role.trim()
    : undefined;
}

function readStringField(profile: Record<string, unknown>, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = profile[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return undefined;
}

/**
 * Retrieves the user's social/profile links, tolerant of casing differences from the backend.
 */
export function getProfileLinks(profile?: UserProfile | null): ProfileLinks {
  if (!profile) return {};
  const p = profile as Record<string, unknown>;
  const nested = p.socialLinks ?? p.SocialLinks;
  const social = nested && typeof nested === "object" ? (nested as Record<string, unknown>) : {};

  return {
    websiteUrl:
      readStringField(social, "websiteUrl", "WebsiteUrl") ??
      readStringField(p, "websiteUrl", "WebsiteUrl", "website", "Website"),
    githubUrl:
      readStringField(social, "githubUrl", "GithubUrl") ??
      readStringField(p, "githubUrl", "GithubUrl", "github", "Github"),
    xUrl:
      readStringField(social, "xUrl", "XUrl") ??
      readStringField(p, "xUrl", "XUrl", "twitter", "Twitter"),
    linkedInUrl:
      readStringField(social, "linkedInUrl", "LinkedInUrl") ??
      readStringField(p, "linkedInUrl", "LinkedInUrl", "linkedin", "LinkedIn"),
  };
}

/**
 * Determines whether the user has completed the post-signup onboarding flow.
 * Tolerant of casing differences from the backend (isProfileCompleted / IsProfileCompleted).
 */
export function isProfileComplete(profile?: UserProfile | null): boolean {
  if (!profile) return false;
  const value =
    profile.isProfileCompleted ?? (profile as Record<string, unknown>).IsProfileCompleted;
  return Boolean(value);
}

type ProfileViewer = Pick<AuthUser, "id" | "userName" | "username"> | null | undefined;

/** `routeId` is the `:id` route param; missing or "me" means the signed-in user. */
export function isOwnProfileRoute(routeId: string | undefined, viewer: ProfileViewer): boolean {
  return Boolean(
    !routeId ||
    routeId === "me" ||
    (viewer?.id && routeId === viewer.id) ||
    (viewer?.userName && routeId === viewer.userName) ||
    (viewer?.username && routeId === viewer.username),
  );
}

export function getFollowersStat(profile: UserProfile | null): number {
  return getStatNumber(
    profile?.totalFollowers,
    profile?.followersCount,
    profile?.followers,
    profile?.followerCount,
    (profile as Record<string, unknown> | null)?.totalFollowerCount,
  );
}

export function getFollowingStat(profile: UserProfile | null): number {
  return getStatNumber(
    profile?.totalFollowed,
    profile?.totalFollowing,
    profile?.followingCount,
    profile?.followedCount,
    profile?.following,
    (profile as Record<string, unknown> | null)?.totalFollowedCount,
  );
}

export function getResourcesStat(profile: UserProfile | null): number {
  return getStatNumber(
    profile?.resourcesCount,
    profile?.totalResources,
    (profile as Record<string, unknown> | null)?.resourceCount,
    (profile as Record<string, unknown> | null)?.totalResourceCount,
  );
}

/**
 * Author details read from one of the user's articles, used when the profile
 * response is missing them.
 */
export function getArticleAuthorFallback(article: Article | undefined): {
  name?: string;
  userName?: string;
  avatarUrl?: string;
} {
  const loose = article as unknown as
    { authorUserName?: string; authorAvatar?: string } | undefined;
  return {
    name: article?.author?.name || article?.author?.userName || article?.authorName,
    userName: article?.author?.userName || loose?.authorUserName,
    avatarUrl: article?.author?.avatarUrl || loose?.authorAvatar,
  };
}
