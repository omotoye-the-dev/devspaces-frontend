import type { ResourcePart } from "@/features/resources/types/resources.types";

export function isPartAFile(part: ResourcePart): boolean {
  if (part.accessType === 0 || part.accessType === "FileUpload") {
    return true;
  }
  if (part.accessType === 1 || part.accessType === "ExternalLink") {
    return false;
  }
  if (part.contentUrl && !part.downloadUrl) {
    return false;
  }
  return Boolean(part.downloadUrl);
}
