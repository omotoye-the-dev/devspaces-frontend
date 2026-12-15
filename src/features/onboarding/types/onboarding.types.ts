export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  userName?: string;
  avatar?: File;
  bio?: string;
  xUrl?: string;
  linkedInUrl?: string;
  githubUrl?: string;
  websiteUrl?: string;
  isProfileCompleted?: boolean;
}

export type OnboardingStep = "tags" | "profile";

export type OnboardingLinks = {
  xUrl: string;
  githubUrl: string;
  linkedInUrl: string;
  websiteUrl: string;
};

export type OnboardingProfileFields = Pick<
  UpdateProfilePayload,
  "bio" | "xUrl" | "githubUrl" | "linkedInUrl" | "websiteUrl" | "avatar"
>;
