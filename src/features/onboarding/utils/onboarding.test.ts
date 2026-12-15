import { describe, expect, it } from "vitest";
import { buildOnboardingProfileFields, toggleId } from "@/features/onboarding/utils/onboarding";

describe("toggleId", () => {
  it("adds a missing id and removes a present one", () => {
    expect(toggleId(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleId(["a", "b"], "a")).toEqual(["b"]);
  });
});

describe("buildOnboardingProfileFields", () => {
  it("trims values and drops blank ones", () => {
    expect(
      buildOnboardingProfileFields(
        "  Hi ",
        { xUrl: " ", githubUrl: "https://github.com/a ", linkedInUrl: "", websiteUrl: "" },
        null,
      ),
    ).toEqual({
      bio: "Hi",
      xUrl: undefined,
      githubUrl: "https://github.com/a",
      linkedInUrl: undefined,
      websiteUrl: undefined,
      avatar: undefined,
    });
  });
});
