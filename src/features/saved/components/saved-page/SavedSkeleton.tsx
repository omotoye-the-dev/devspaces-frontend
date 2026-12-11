import type { JSX } from "react";
import { Skeleton } from "@/shared/ui";

export function SavedSkeleton(): JSX.Element {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={`skeleton-${idx}`}
          className="bg-white border border-border rounded-xl p-5 shadow-2xs space-y-4"
        >
          <div className="flex items-start gap-3.5">
            <Skeleton className="w-12 h-12 rounded-xl shrink-0" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-3 w-20 rounded" />
              <Skeleton className="h-5 w-4/5 rounded" />
            </div>
          </div>
          <Skeleton className="h-12 w-full rounded" />
        </div>
      ))}
    </div>
  );
}
