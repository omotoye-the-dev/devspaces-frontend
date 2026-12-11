import type {
  NewPartDraft,
  ResourceCategoryType,
  UploadMode,
} from "@/features/resources/types/resources.types";
import { CATEGORIES } from "@/features/resources/constants/addResource.constants";

const DEFAULT_CATEGORY: ResourceCategoryType = "documentation";

export function isHttpUrl(value: string): boolean {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

/** "all" and unknown ids fall back to the default category. */
export function resolveInitialCategory(initialCategory: string): ResourceCategoryType {
  return initialCategory !== "all" && CATEGORIES.some((c) => c.id === initialCategory)
    ? (initialCategory as ResourceCategoryType)
    : DEFAULT_CATEGORY;
}

export function getDefaultUploadMode(category: ResourceCategoryType): UploadMode {
  return CATEGORIES.find((c) => c.id === category)?.defaultMode ?? "url";
}

interface ResourceFormValues {
  title: string;
  uploadMode: UploadMode;
  url: string;
  file: File | null;
}

/** Returns the message to show for the first problem, or null when the form can be sent. */
export function validateResourceForm({
  title,
  uploadMode,
  url,
  file,
}: ResourceFormValues): string | null {
  if (!title.trim()) return "Please enter a title for the resource";

  if (uploadMode === "url") {
    const trimmed = url.trim();
    if (!trimmed) return "Please provide the resource URL";
    try {
      new URL(trimmed);
    } catch {
      return "Please enter a valid web URL";
    }
    if (!isHttpUrl(trimmed)) return "URL must begin with http:// or https://";
    return null;
  }

  return file ? null : "Please select or drop a file to upload";
}

export function isResourceFormReady(values: ResourceFormValues): boolean {
  return (
    values.title.trim().length > 0 &&
    (values.uploadMode === "url" ? values.url.trim().length > 0 : values.file !== null)
  );
}

export function getResourceSharedMessage(parts: NewPartDraft[]): string {
  return parts.length > 0
    ? `Resource & ${parts.length} chapter${parts.length > 1 ? "s" : ""} shared!`
    : "Resource shared with the community!";
}
