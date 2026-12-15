import type { JSX } from "react";
import { Avatar } from "@/shared/ui";
import type { ResourceDetail } from "@/features/resources/types/resources.types";
import { ResourceAccessSection } from "@/features/resources/components/resource-detail-modal/ResourceAccessSection";
import { ResourcePartsList } from "@/features/resources/components/resource-detail-modal/ResourcePartsList";

interface ResourceDetailContentProps {
  detail: ResourceDetail;
  isDownloading: boolean;
  downloadingPartId: string | null;
  onDownload: (partId?: string) => void;
}

export function ResourceDetailContent({
  detail,
  isDownloading,
  downloadingPartId,
  onDownload,
}: ResourceDetailContentProps): JSX.Element {
  return (
    <>
      <div className="space-y-4">
        {detail.logoUrl && (
          <div className="w-full max-h-48 rounded-xl overflow-hidden border border-border bg-slate-100 flex items-center justify-center">
            <img src={detail.logoUrl} alt={detail.title} className="w-full h-full object-cover" />
          </div>
        )}

        <h1 className="text-xl sm:text-2xl font-bold text-text leading-snug">{detail.title}</h1>

        <div className="flex items-center gap-3 py-1">
          <Avatar
            name={detail.uploader?.name || detail.uploader?.username || "Author"}
            src={detail.uploader?.avatarUrl || undefined}
            size="sm"
            className="ring-1 ring-border"
          />
          <div>
            <p className="text-xs sm:text-sm font-semibold text-text">
              {detail.uploader?.name || detail.uploader?.username || "Community Member"}
            </p>
            <p className="text-[11px] text-text/50">@{detail.uploader?.username || "devspace"}</p>
          </div>
        </div>
      </div>

      <div className="prose prose-sm max-w-none text-text/80 leading-relaxed whitespace-pre-wrap bg-slate-50/50 p-4 rounded-xl border border-border/60">
        {detail.description}
      </div>

      <ResourceAccessSection
        detail={detail}
        isDownloading={isDownloading}
        onDownload={() => onDownload()}
      />

      {detail.parts && detail.parts.length > 0 && (
        <ResourcePartsList
          parts={detail.parts}
          downloadingPartId={downloadingPartId}
          onDownloadPart={onDownload}
        />
      )}

      {detail.tags && detail.tags.length > 0 && (
        <div className="space-y-2 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-text/50">Tags</h3>
          <div className="flex flex-wrap gap-1.5">
            {detail.tags.map((tag) => (
              <span
                key={tag.name}
                className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-text/70 rounded-md border border-border/40"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
