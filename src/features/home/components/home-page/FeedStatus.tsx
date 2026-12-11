import type { JSX } from "react";
import { LoaderIcon } from "@/assets/icons/LoaderIcon";

export function FeedLoadingMore(): JSX.Element {
  return (
    <div className="flex items-center justify-center py-6">
      <div className="flex items-center gap-2.5 text-text/40">
        <LoaderIcon className="w-4 h-4 animate-spin" aria-hidden="true" />
        <span className="text-xs font-medium">Loading more…</span>
      </div>
    </div>
  );
}

export function FeedEndMarker(): JSX.Element {
  return (
    <div className="flex items-center justify-center py-6">
      <div className="flex items-center gap-2 text-text/30">
        <div className="h-px w-16 bg-border" />
        <span className="text-xs font-medium">You are all caught up</span>
        <div className="h-px w-16 bg-border" />
      </div>
    </div>
  );
}
