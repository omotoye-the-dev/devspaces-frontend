import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getResourceById } from "@/features/resources/api/resources.api";
import { useResourceDownload } from "@/features/resources/hooks/useResourceDownload";
import { useResourceDetailActions } from "@/features/resources/hooks/useResourceDetailActions";
import type {
  ResourceDetail,
  ResourceVoteChangeHandler,
} from "@/features/resources/types/resources.types";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { toast } from "@/shared/hooks/useToast";
import { queryKeys } from "@/shared/lib/queryKeys";
import { useCacheValue } from "@/shared/lib/useCacheField";

interface UseResourceDetailModalOptions {
  resourceId: string | null;
  open: boolean;
  onClose: () => void;
  onVoteChange?: ResourceVoteChangeHandler;
  onSaveChange?: (resourceId: string, isSaved: boolean) => void;
}

export function useResourceDetailModal({
  resourceId,
  open,
  onClose,
  onVoteChange,
  onSaveChange,
}: UseResourceDetailModalOptions) {
  // Shares the cached resource record with the details page and editor.
  const queryKey = useMemo(() => queryKeys.resources.detail(resourceId ?? ""), [resourceId]);
  const query = useQuery({
    queryKey,
    enabled: open && Boolean(resourceId),
    retry: false,
    queryFn: async ({ signal }) => {
      try {
        return (await getResourceById(resourceId as string)).data ?? null;
      } catch (err: unknown) {
        toast.error(getApiErrorMessage(err, "Failed to load resource details"));
        if (!signal.aborted) onClose();
        throw err;
      }
    },
  });
  const [cachedDetail, setDetail] = useCacheValue<ResourceDetail | null>(queryKey, query.data);
  const detail = open ? cachedDetail : null;
  const isLoading = open && Boolean(resourceId) && query.isLoading;

  const download = useResourceDownload(detail);
  const actions = useResourceDetailActions(detail, setDetail, {
    onVoteChange,
    onSaveChange,
    unsavedMessage: "Resource removed from library",
  });

  return { detail, isLoading, ...download, ...actions };
}
