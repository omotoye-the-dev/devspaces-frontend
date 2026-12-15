import type { JSX } from "react";
import { HiCheck } from "react-icons/hi2";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { OnboardingState } from "@/features/onboarding/hooks/useOnboarding";

export function OnboardingTagsStep({ state }: { state: OnboardingState }): JSX.Element {
  const { availableTags, selectedTagIds, isSubmitting } = state;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-text tracking-tight">What are you interested in?</h2>
        <p className="text-sm text-text/60">
          Pick a few topics so we can personalize your feed. You can change these anytime.
        </p>
      </div>

      {state.isLoadingTags ? (
        <div className="py-8 text-center text-sm text-text/50">Loading topics...</div>
      ) : availableTags.length === 0 ? (
        <div className="py-8 text-center text-sm text-text/50">No topics available right now.</div>
      ) : (
        <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto hover-scrollbar pr-1">
          {availableTags.map((tag) => {
            const isSelected = selectedTagIds.includes(tag.id);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => state.toggleTag(tag.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full font-medium transition-all duration-150 cursor-pointer border",
                  isSelected
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-text/70 border-border hover:border-primary/40 hover:text-primary",
                )}
              >
                {isSelected && <HiCheck className="w-3.5 h-3.5" />}
                <span>#{tag.name}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <Button variant="ghost" onClick={state.skip} disabled={isSubmitting}>
          Skip for now
        </Button>
        <Button
          variant="primary"
          onClick={state.goToProfile}
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
