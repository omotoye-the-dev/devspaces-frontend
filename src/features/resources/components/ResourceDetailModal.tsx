import type { JSX } from "react";
import { Modal } from "@/shared/ui";
import { useResourceDetailModal } from "@/features/resources/hooks/useResourceDetailModal";
import { ResourceDetailModalHeader } from "@/features/resources/components/resource-detail-modal/ResourceDetailModalHeader";
import { ResourceDetailModalSkeleton } from "@/features/resources/components/resource-detail-modal/ResourceDetailModalSkeleton";
import { ResourceDetailContent } from "@/features/resources/components/resource-detail-modal/ResourceDetailContent";
import { ResourceDetailModalFooter } from "@/features/resources/components/resource-detail-modal/ResourceDetailModalFooter";
import type { ResourceVoteChangeHandler } from "@/features/resources/types/resources.types";

export interface ResourceDetailModalProps {
  resourceId: string | null;
  open: boolean;
  onClose: () => void;
  onVoteChange?: ResourceVoteChangeHandler;
  onSaveChange?: (resourceId: string, isSaved: boolean) => void;
}

export function ResourceDetailModal({
  resourceId,
  open,
  onClose,
  onVoteChange,
  onSaveChange,
}: ResourceDetailModalProps): JSX.Element | null {
  const modal = useResourceDetailModal({ resourceId, open, onClose, onVoteChange, onSaveChange });
  const { detail } = modal;

  if (!open) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      showCloseButton={false}
      className="p-0 overflow-hidden bg-white rounded-2xl border border-border shadow-2xl"
    >
      <div className="flex flex-col max-h-[85vh]">
        <ResourceDetailModalHeader
          category={detail?.category}
          createdAt={detail?.createdAt}
          onClose={onClose}
        />

        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6 slim-scrollbar">
          {modal.isLoading ? (
            <ResourceDetailModalSkeleton />
          ) : detail ? (
            <ResourceDetailContent
              detail={detail}
              isDownloading={modal.isDownloading}
              downloadingPartId={modal.downloadingPartId}
              onDownload={(partId) => void modal.handleDownload(partId)}
            />
          ) : (
            <div className="py-12 text-center text-sm text-text/50">Resource not found</div>
          )}
        </div>

        <ResourceDetailModalFooter
          detail={detail}
          onUpvote={() => void modal.handleVoteToggle()}
          onDownvote={() => void modal.handleDownvoteToggle()}
          onSave={() => void modal.handleSaveToggle()}
          onClose={onClose}
        />
      </div>
    </Modal>
  );
}
