import type {
  OnboardingLinks,
  OnboardingProfileFields,
} from "@/features/onboarding/types/onboarding.types";

export function toggleId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((t) => t !== id) : [...ids, id];
}

/** Blank fields are left out so they don't overwrite anything on the profile. */
export function buildOnboardingProfileFields(
  bio: string,
  links: OnboardingLinks,
  avatar: File | null,
): OnboardingProfileFields {
  return {
    bio: bio.trim() || undefined,
    xUrl: links.xUrl.trim() || undefined,
    githubUrl: links.githubUrl.trim() || undefined,
    linkedInUrl: links.linkedInUrl.trim() || undefined,
    websiteUrl: links.websiteUrl.trim() || undefined,
    avatar: avatar ?? undefined,
  };
}
