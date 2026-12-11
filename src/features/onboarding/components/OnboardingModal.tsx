import type { JSX } from "react";
import { Modal } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import { useOnboarding } from "@/features/onboarding/hooks/useOnboarding";
import { OnboardingTagsStep } from "@/features/onboarding/components/onboarding-modal/OnboardingTagsStep";
import { OnboardingProfileStep } from "@/features/onboarding/components/onboarding-modal/OnboardingProfileStep";

export interface OnboardingModalProps {
  open: boolean;
  onComplete: () => void;
}

export function OnboardingModal({ open, onComplete }: OnboardingModalProps): JSX.Element {
  const state = useOnboarding(open, onComplete);
  const { step } = state;

  if (!open) return <></>;

  return (
    <Modal
      open={open}
      onClose={() => {}}
      closeOnOverlayClick={false}
      closeOnEscape={false}
      size="lg"
      showCloseButton={false}
    >
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "h-1.5 flex-1 rounded-full",
              step === "tags" ? "bg-primary" : "bg-primary/40",
            )}
          />
          <div
            className={cn(
              "h-1.5 flex-1 rounded-full",
              step === "profile" ? "bg-primary" : "bg-border",
            )}
          />
        </div>

        {step === "tags" ? (
          <OnboardingTagsStep state={state} />
        ) : (
          <OnboardingProfileStep state={state} />
        )}
      </div>
    </Modal>
  );
}
