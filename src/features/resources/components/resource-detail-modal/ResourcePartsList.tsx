import type { JSX } from "react";
import { FiDownload, FiExternalLink, FiLayers } from "react-icons/fi";
import { Button } from "@/shared/ui";
import { isPartAFile } from "@/features/resources/utils/resourcePart";
import type { ResourcePart } from "@/features/resources/types/resources.types";

interface ResourcePartsListProps {
  parts: ResourcePart[];
  downloadingPartId: string | null;
  onDownloadPart: (partId: string) => void;
}

export function ResourcePartsList({
  parts,
  downloadingPartId,
  onDownloadPart,
}: ResourcePartsListProps): JSX.Element {
  return (
    <div className="space-y-3 pt-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-text/50 flex items-center gap-1.5">
          <FiLayers className="w-3.5 h-3.5" />
          <span>Chapters & Modules ({parts.length})</span>
        </h3>
      </div>

      <div className="space-y-2">
        {parts.map((part) => (
          <div
            key={part.partId}
            className="p-3.5 rounded-xl border border-border bg-white flex items-center justify-between gap-3 shadow-2xs hover:border-border/90 transition-all"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-text truncate">
                {part.sequenceOrder}. {part.title}
              </p>
              {part.description && (
                <p className="text-[11px] text-text/60 truncate mt-0.5">{part.description}</p>
              )}
            </div>

            {isPartAFile(part) ? (
              <Button
                variant="outline"
                size="sm"
                leftIcon={<FiDownload className="w-3.5 h-3.5" />}
                onClick={() => onDownloadPart(part.partId)}
                isLoading={downloadingPartId === part.partId}
                className="shrink-0 text-xs font-semibold"
              >
                Download
              </Button>
            ) : (
              <a
                href={part.contentUrl || part.downloadUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-text hover:text-primary hover:border-primary/50 hover:bg-slate-50 transition-all shrink-0 shadow-2xs"
              >
                <span>Visit Link</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
