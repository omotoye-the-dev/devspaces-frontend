import { useState } from "react";
import { downloadResource } from "@/features/resources/api/resources.api";
import type { ResourceDetail } from "@/features/resources/types/resources.types";
import {
  canFallBackAfterError,
  getStoredDownloadUrl,
  openInNewTab,
} from "@/features/resources/utils/resourceDownload";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { toast } from "@/shared/hooks/useToast";
import { DOWNLOAD_TOAST_DURATION_MS } from "@/features/resources/constants/resource.constants";

interface UseResourceDownloadOptions {
  /** Return false to cancel, e.g. when the user must sign in first. */
  canDownload?: () => boolean;
}

function startDownload(url: string, title: string): void {
  openInNewTab(url);
  // Popup blockers can stop the new tab without telling us, so always offer a manual link.
  toast.success(title, {
    duration: DOWNLOAD_TOAST_DURATION_MS,
    action: { label: "Open file", onClick: () => openInNewTab(url) },
  });
}

export function useResourceDownload(
  resource: ResourceDetail | null | undefined,
  { canDownload }: UseResourceDownloadOptions = {},
) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadingPartId, setDownloadingPartId] = useState<string | null>(null);

  const setPending = (partId: string | undefined, pending: boolean): void => {
    if (partId) {
      setDownloadingPartId(pending ? partId : null);
    } else {
      setIsDownloading(pending);
    }
  };

  const handleDownload = async (partId?: string): Promise<void> => {
    if (!resource) return;
    if (canDownload && !canDownload()) return;

    const storedUrl = getStoredDownloadUrl(resource, partId);
    setPending(partId, true);

    try {
      const res = await downloadResource(resource.id, partId);
      const url = res.data?.downloadUrl || storedUrl;
      if (url) {
        startDownload(url, `Download started: ${res.data?.fileName || "File"}`);
      } else {
        toast.error("This file is not available for download right now");
      }
    } catch (err: unknown) {
      if (storedUrl && canFallBackAfterError(err)) {
        startDownload(storedUrl, "Opening the saved copy of this file");
      } else {
        toast.error(getApiErrorMessage(err, "Failed to initialize download"));
      }
    } finally {
      setPending(partId, false);
    }
  };

  return { isDownloading, downloadingPartId, handleDownload };
}
