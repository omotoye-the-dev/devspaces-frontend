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
