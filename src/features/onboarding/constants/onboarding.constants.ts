import type { OnboardingLinks } from "@/features/onboarding/types/onboarding.types";

/** How many suggested interests to show on the first step. */
export const ONBOARDING_TAG_LIMIT = 24;

/** Most interests a user can select. */
export const ONBOARDING_MAX_SELECTED_TAGS = 10;

export const ONBOARDING_LINK_FIELDS: {
  key: keyof OnboardingLinks;
  label: string;
  placeholder: string;
}[] = [
  { key: "xUrl", label: "X (Twitter)", placeholder: "https://x.com/username" },
  { key: "githubUrl", label: "GitHub", placeholder: "https://github.com/username" },
  { key: "linkedInUrl", label: "LinkedIn", placeholder: "https://linkedin.com/in/username" },
  { key: "websiteUrl", label: "Website", placeholder: "https://yourwebsite.com" },
];

export const EMPTY_ONBOARDING_LINKS: OnboardingLinks = {
  xUrl: "",
  githubUrl: "",
  linkedInUrl: "",
  websiteUrl: "",
};
