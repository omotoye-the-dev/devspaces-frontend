import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { updateInterestedTags, updateProfile } from "@/features/onboarding/api/onboardingApi";
import { toast } from "@/shared/hooks/useToast";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { useTags } from "@/features/articles/api/tagQueries";
import type {
  OnboardingLinks,
  OnboardingProfileFields,
  OnboardingStep,
} from "@/features/onboarding/types/onboarding.types";
import {
  EMPTY_ONBOARDING_LINKS,
  ONBOARDING_MAX_SELECTED_TAGS,
  ONBOARDING_TAG_LIMIT,
} from "@/features/onboarding/constants/onboarding.constants";
import { buildOnboardingProfileFields, toggleId } from "@/features/onboarding/utils/onboarding";

/** Two-step onboarding: pick interests, then fill in the profile. Skipping still finishes setup. */
export function useOnboarding(open: boolean, onComplete: () => void) {
  const [step, setStep] = useState<OnboardingStep>("tags");
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  // Suggested interests (shared tag cache); only tags with an id can be saved
  const { data: tagsData, isLoading: isLoadingTags } = useTags(ONBOARDING_TAG_LIMIT, open);
  const availableTags = useMemo(
    () => (tagsData ?? []).filter((t) => t.id).map((t) => ({ id: t.id as string, name: t.name })),
    [tagsData],
  );

  const [bio, setBio] = useState("");
  const [links, setLinks] = useState<OnboardingLinks>(EMPTY_ONBOARDING_LINKS);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Object URLs hold the file in memory until revoked: free the old one on change and unmount.
  useEffect(() => {
    if (!avatarPreview) return;
    return () => URL.revokeObjectURL(avatarPreview);
  }, [avatarPreview]);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  // Step 1 -> 2: save interests now so a failure surfaces here, on the step that caused it.
  const goToProfile = async (): Promise<void> => {
    if (selectedTagIds.length === 0) {
      setStep("profile");
      return;
    }
    setIsSubmitting(true);
    try {
      await updateInterestedTags(selectedTagIds);
      setStep("profile");
    } catch (err: unknown) {
      toast.error(getApiErrorMessage(err, "Couldn't save your interests. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const finishOnboarding = async (profileFields: OnboardingProfileFields = {}): Promise<void> => {
    setIsSubmitting(true);
    try {
      await updateProfile({ ...profileFields, isProfileCompleted: true });
      toast.success("Welcome to DevSpace!");
      onComplete();
    } catch (err: unknown) {
      // Stay open so the user keeps what they typed and can retry or skip.
      toast.error(getApiErrorMessage(err, "Couldn't save your profile. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Skipping from step 1 still saves any interests already picked (best effort).
  const skipFromTags = async (): Promise<void> => {
    if (selectedTagIds.length > 0) {
      try {
        await updateInterestedTags(selectedTagIds);
      } catch {
        // Non-blocking: interests can be edited later from the profile.
      }
    }
    await finishOnboarding();
  };

  return {
    step,
    availableTags,
    isLoadingTags,
    selectedTagIds,
    toggleTag: (id: string) => {
      if (!selectedTagIds.includes(id) && selectedTagIds.length >= ONBOARDING_MAX_SELECTED_TAGS) {
        toast.error(`You can pick up to ${ONBOARDING_MAX_SELECTED_TAGS} interests.`);
        return;
      }
      setSelectedTagIds((prev) => toggleId(prev, id));
    },
    bio,
    setBio,
    links,
    setLink: (key: keyof OnboardingLinks, value: string) =>
      setLinks((prev) => ({ ...prev, [key]: value })),
    avatarPreview,
    handleAvatarChange,
    isSubmitting,
    goToProfile: () => void goToProfile(),
    skip: () => void (step === "tags" ? skipFromTags() : finishOnboarding()),
    submitProfile: () =>
      void finishOnboarding(buildOnboardingProfileFields(bio, links, avatarFile)),
  };
}

export type OnboardingState = ReturnType<typeof useOnboarding>;
