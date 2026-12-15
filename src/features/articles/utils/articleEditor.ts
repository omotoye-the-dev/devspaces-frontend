import {
  COVER_IMAGE_MAX_MB,
  PUBLISH_MIN_CONTENT_LENGTH,
  PUBLISH_MIN_TITLE_LENGTH,
  WORDS_PER_MINUTE,
} from "@/features/articles/constants/article.constants";

/** "Hello, World!" → "hello-world" */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function getReadingTimeMinutes(wordCount: number): number {
  return Math.ceil(wordCount / WORDS_PER_MINUTE);
}

export function buildPublishChecklist(values: {
  title: string;
  tagCount: number;
  coverImage: string;
  characterCount: number;
}): { label: string; isMet: boolean }[] {
  return [
    { label: "Add a title", isMet: values.title.trim().length >= PUBLISH_MIN_TITLE_LENGTH },
    { label: "Add at least one tag", isMet: values.tagCount >= 1 },
    { label: "Add a cover image", isMet: Boolean(values.coverImage.trim()) },
    {
      label: `Write at least ${PUBLISH_MIN_CONTENT_LENGTH} characters`,
      isMet: values.characterCount >= PUBLISH_MIN_CONTENT_LENGTH,
    },
  ];
}

/** Returns the message to show when the file can't be used as a cover image, else null. */
export function validateCoverImage(file: Pick<File, "type" | "size">): string | null {
  if (!file.type.startsWith("image/")) {
    return "Please select a valid image file (PNG, JPG, WEBP, etc.)";
  }
  if (file.size > COVER_IMAGE_MAX_MB * 1024 * 1024) {
    return `Image size must be less than ${COVER_IMAGE_MAX_MB}MB`;
  }
  return null;
}
