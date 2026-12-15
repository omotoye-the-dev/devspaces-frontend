import { useState, useCallback, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getResourceById } from "@/features/resources/api/resources.api";
import { useResourceDownload } from "@/features/resources/hooks/useResourceDownload";
import { useResourceDetailActions } from "@/features/resources/hooks/useResourceDetailActions";
import { normalizeResourceUpdate } from "@/features/resources/utils/liveUpdate";
import type {
  ResourceDetail,
  LinkPreviewResponseData,
} from "@/features/resources/types/resources.types";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { useAuthStore } from "@/store";
import { useLiveHub } from "@/shared/hooks/useLiveHub";
import { toast } from "@/shared/hooks/useToast";
import { useRequireAuth } from "@/features/auth/hooks/useRequireAuth";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/shared/lib/queryKeys";
import { useCacheValue } from "@/shared/lib/useCacheField";
import { COPY_FEEDBACK_MS } from "@/features/resources/constants/resource.constants";

/** Loads one resource and exposes voting, saving, sharing and chapter/preview state for the details page. */
export function useResourceDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.user);

  // The resource record lives in the query cache (shared with the resource modal and
  // editor); the optimistic vote/save handlers below write to it via setResource.
  const queryKey = useMemo(() => queryKeys.resources.detail(id ?? ""), [id]);
  const query = useQuery({
    queryKey,
    enabled: Boolean(id),
    retry: false, // show "not found" immediately, as before
    // A missing record is null ("not found" UI), never undefined (TanStack treats that as an error)
    queryFn: async () => (await getResourceById(id as string)).data ?? null,
  });
  const [resource, setResource] = useCacheValue<ResourceDetail | null>(queryKey, query.data);
  const isLoading = Boolean(id) && query.isLoading;
  const error = query.error
    ? getApiErrorMessage(query.error, "Failed to load resource details.")
    : null;

  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [ogCoverImage, setOgCoverImage] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState<boolean>(false);
  const [expandedPartPreviewId, setExpandedPartPreviewId] = useState<string | null>(null);

  const handlePreviewLoaded = useCallback(
    (preview: LinkPreviewResponseData): void => {
      if (!resource?.logoUrl && preview.imageUrl) {
        setOgCoverImage(preview.imageUrl);
      }
    },
    [resource?.logoUrl],
  );

  const [prevId, setPrevId] = useState<string | undefined>(id);
  if (id !== prevId) {
    setPrevId(id);
    setBannerError(false);
  }

  useLiveHub({
    type: "resource",
    id,
    onUpdate: (data) => {
      const counts = normalizeResourceUpdate(data);
      if (!counts) return;
      setResource((prev) => (prev ? { ...prev, ...counts } : prev));
    },
  });

  const requireAuth = useRequireAuth();

  const { handleVoteToggle, handleDownvoteToggle, handleSaveToggle } = useResourceDetailActions(
    resource,
    setResource,
    { canAct: requireAuth },
  );

  const { isDownloading, downloadingPartId, handleDownload } = useResourceDownload(resource, {
    canDownload: () => requireAuth("download this resource"),
  });

  const handleShare = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setIsCopied(false), COPY_FEEDBACK_MS);
    } catch {
      toast.error("Could not copy link to clipboard");
    }
  };

  return {
    resource,
    setResource,
    isLoading,
    error,
    isDownloading,
    downloadingPartId,
    isCopied,
    setIsCopied,
    ogCoverImage,
    setOgCoverImage,
    bannerError,
    setBannerError,
    expandedPartPreviewId,
    setExpandedPartPreviewId,
    prevId,
    setPrevId,
    id,
    navigate,
    currentUser,
    handlePreviewLoaded,
    requireAuth,
    handleVoteToggle,
    handleDownvoteToggle,
    handleSaveToggle,
    handleDownload,
    handleShare,
  };
}

export type UseResourceDetailsResult = ReturnType<typeof useResourceDetails>;
