export type PeopleFilter = "all" | "active" | "recent";

export type PeopleProfile = {
  id: string;
  name: string;
  username: string;
  role: string;
  bio: string;
  status: "online" | "away" | "offline";
  avatarUrl?: string | null;
  joinedAt?: string;
  contributions: {
    articlesCount: number;
    resourcesCount: number;
    discussionsCount: number;
    totalContributions: number;
  };
  followersCount: number;
  followingCount: number;
  githubUrl?: string | null;
};

export type SocialLinks = {
  xUrl?: string | null;
  linkedInUrl?: string | null;
  githubUrl?: string | null;
  websiteUrl?: string | null;
};

export type PeopleApiUser = {
  userId: string;
  username: string;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  role?: string | null;
  hasActiveSession?: boolean | null;
  joinedAt?: string | null;
  socialLinks?: SocialLinks | null;
  contributions?: {
    articlesCount?: number | null;
    resourcesCount?: number | null;
    discussionsCount?: number | null;
    totalContributions?: number | null;
  } | null;
  stats?: {
    followersCount?: number | null;
    followingCount?: number | null;
  } | null;
};

export type PeopleEnvelope = {
  success?: boolean;
  message?: string;
  data?: unknown;
  errors?: unknown[] | null;
};

export type PeopleView = "grid" | "list";
