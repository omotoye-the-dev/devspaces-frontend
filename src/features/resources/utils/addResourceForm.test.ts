import { describe, expect, it } from "vitest";
import type { NewPartDraft } from "@/features/resources/types/resources.types";
import {
  getResourceSharedMessage,
  isHttpUrl,
  isResourceFormReady,
  resolveInitialCategory,
  validateResourceForm,
} from "@/features/resources/utils/addResourceForm";

describe("isHttpUrl", () => {
  it("accepts only http and https URLs", () => {
    expect(isHttpUrl("https://x.dev")).toBe(true);
    expect(isHttpUrl("ftp://x.dev")).toBe(false);
    expect(isHttpUrl("not a url")).toBe(false);
  });
});

describe("resolveInitialCategory", () => {
  it("falls back to documentation for 'all' and unknown ids", () => {
    expect(resolveInitialCategory("all")).toBe("documentation");
    expect(resolveInitialCategory("nope")).toBe("documentation");
  });
});

describe("validateResourceForm", () => {
  const base = { title: "T", uploadMode: "url" as const, url: "https://x.dev", file: null };

  it("passes a complete link resource", () => {
    expect(validateResourceForm(base)).toBeNull();
  });

  it("reports the first problem", () => {
    expect(validateResourceForm({ ...base, title: " " })).toBe(
      "Please enter a title for the resource",
    );
    expect(validateResourceForm({ ...base, url: "" })).toBe("Please provide the resource URL");
    expect(validateResourceForm({ ...base, url: "nope" })).toBe("Please enter a valid web URL");
    expect(validateResourceForm({ ...base, url: "ftp://x.dev" })).toBe(
      "URL must begin with http:// or https://",
    );
    expect(validateResourceForm({ ...base, uploadMode: "file" })).toBe(
      "Please select or drop a file to upload",
    );
  });

  it("isResourceFormReady matches the submit button's enabled state", () => {
    expect(isResourceFormReady(base)).toBe(true);
    expect(isResourceFormReady({ ...base, uploadMode: "file" })).toBe(false);
  });
});

describe("getResourceSharedMessage", () => {
  it("mentions chapters when there are any", () => {
    expect(getResourceSharedMessage([])).toBe("Resource shared with the community!");
    expect(getResourceSharedMessage([{}, {}] as NewPartDraft[])).toBe(
      "Resource & 2 chapters shared!",
    );
  });
});
