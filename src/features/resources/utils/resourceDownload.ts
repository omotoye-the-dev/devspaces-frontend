import axios from "axios";
import type { ResourceDetail } from "@/features/resources/types/resources.types";
import { DOWNLOAD_NO_FALLBACK_STATUSES } from "@/features/resources/constants/resource.constants";

export function getStoredDownloadUrl(resource: ResourceDetail, partId?: string): string | null {
  if (partId) {
    const part = resource.parts.find((p) => p.partId === partId);
    return part?.downloadUrl || null;
  }
  return resource.fileDetails?.fileUrl || null;
}

/**
 * The stored URL is only a stand-in for a server that is unreachable or misbehaving.
 * When the server refuses access, opening the stored URL would bypass that decision.
 */
export function canFallBackAfterError(error: unknown): boolean {
  if (!axios.isAxiosError(error)) return true;
  const status = error.response?.status;
  return status === undefined || !DOWNLOAD_NO_FALLBACK_STATUSES.has(status);
}

export function openInNewTab(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
