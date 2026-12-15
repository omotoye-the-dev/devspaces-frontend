import type { MouseEvent } from "react";

export interface UserProfile {
  id?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  fullName?: string;
  userName?: string;
  username?: string;
  email?: string;
  avatarUrl?: string | null;
  avatar?: string | null;
  profilePictureUrl?: string | null;
  role?: string;
  bio?: string;
  totalFollowers?: number;
  totalFollowed?: number;
  following?: boolean;
  isFollowing?: boolean;
  followersCount?: number | string;
  followingCount?: number | string;
  articlesCount?: number | string;
  resourcesCount?: number | string;
  isProfileCompleted?: boolean;
  socialLinks?: {
    xUrl?: string | null;
    linkedInUrl?: string | null;
    githubUrl?: string | null;
    websiteUrl?: string | null;
  };
  [key: string]: unknown;
}

export interface FollowResponse {
  isFollowing?: boolean;
  followersCount?: number;
  message?: string;
}

export interface ProfileLinks {
  websiteUrl?: string;
  githubUrl?: string;
  xUrl?: string;
  linkedInUrl?: string;
}

export interface UserActivityItem {
  id: string;
  action: string;
  targetType: string;
  targetId: string;
  targetTitle: string;
  targetSlug?: string;
  visibility?: string;
  createdAt: string;
}

export interface UserActivityPagination {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface UserActivityPage {
  items: UserActivityItem[];
  pagination: UserActivityPagination;
}

export interface UserActivityApiResponse {
  success: boolean;
  message: string;
  data: Array<Record<string, unknown>>;
  pagination?: UserActivityPagination;
}

export interface UserAboutInfo {
  userId: string;
  username: string;
  followersCount: number;
  followingCount: number;
}

export interface UserAboutApiResponse {
  success: boolean;
  message: string;
  data: Record<string, unknown>;
  errors: string[] | string | null;
}

export type ResourceAction = (resId: string, e: MouseEvent<HTMLButtonElement>) => Promise<void>;

export type ProfileTab = "articles" | "resources" | "activity" | "about";
