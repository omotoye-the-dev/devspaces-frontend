import type { JSX } from "react";
import { FiDownload, FiFile } from "react-icons/fi";
import { Button } from "@/shared/ui";
import { ResourceLinkPreviewCard } from "@/features/resources/components/ResourceLinkPreviewCard";
import { formatFileSize } from "@/features/resources/utils/resourceFormat";
import type { ResourceDetail } from "@/features/resources/types/resources.types";

interface ResourceAccessSectionProps {
  detail: ResourceDetail;
  isDownloading: boolean;
  onDownload: () => void;
}

export function ResourceAccessSection({
  detail,
  isDownloading,
  onDownload,
}: ResourceAccessSectionProps): JSX.Element {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold uppercase tracking-wider text-text/50">Resource Access</h3>

      {detail.externalUrl ? (
        <ResourceLinkPreviewCard
          url={detail.externalUrl}
          fallbackTitle={detail.title}
          fallbackDescription={detail.description}
        />
      ) : detail.fileDetails ? (
        <div className="p-4 rounded-xl border border-border bg-white flex items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <FiFile className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-text truncate">
                {detail.fileDetails.fileName}
              </p>
              <p className="text-[11px] text-text/50 mt-0.5">
                {formatFileSize(detail.fileDetails.fileSizeBytes)} •{" "}
                {detail.fileDetails.format.toUpperCase()}
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<FiDownload className="w-3.5 h-3.5" />}
            onClick={onDownload}
            isLoading={isDownloading}
            className="shrink-0 text-xs font-semibold"
          >
            Download
          </Button>
        </div>
      ) : null}
    </div>
  );
}
