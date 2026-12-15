import { useRef, type JSX } from "react";
import { HiOutlineCamera } from "react-icons/hi2";
import { Button, Input, Textarea, Avatar } from "@/shared/ui";
import { useAuthStore } from "@/store";
import type { OnboardingState } from "@/features/onboarding/hooks/useOnboarding";
import { ONBOARDING_LINK_FIELDS } from "@/features/onboarding/constants/onboarding.constants";

export function OnboardingProfileStep({ state }: { state: OnboardingState }): JSX.Element {
  const currentUser = useAuthStore((s) => s.user);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isSubmitting } = state;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-text tracking-tight">Tell us about yourself</h2>
        <p className="text-sm text-text/60">
          Add a photo, bio, and links so other developers can get to know you.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar
            size="xl"
            name={currentUser?.firstName || currentUser?.username}
            src={state.avatarPreview ?? currentUser?.avatarUrl ?? undefined}
            href={false}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Upload avatar"
            className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary text-white flex items-center justify-center shadow-md hover:bg-primary-dark transition-colors cursor-pointer"
          >
            <HiOutlineCamera className="w-3.5 h-3.5" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={state.handleAvatarChange}
          />
        </div>
        <p className="text-xs text-text/50">Click the camera icon to upload a profile photo.</p>
      </div>

      <Textarea
        label="Bio"
        placeholder="Tell the community a bit about yourself..."
        value={state.bio}
        onChange={(e) => state.setBio(e.target.value)}
        rows={3}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ONBOARDING_LINK_FIELDS.map((field) => (
          <Input
            key={field.key}
            label={field.label}
            placeholder={field.placeholder}
            value={state.links[field.key]}
            onChange={(e) => state.setLink(field.key, e.target.value)}
          />
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <Button variant="ghost" onClick={state.skip} disabled={isSubmitting}>
          Skip for now
        </Button>
        <Button
          variant="primary"
          onClick={state.submitProfile}
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Finish setup
        </Button>
      </div>
    </div>
  );
}
