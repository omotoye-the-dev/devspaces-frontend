import type { JSX } from "react";
import { Skeleton } from "@/shared/ui";

export function HistorySkeleton(): JSX.Element {
  return (
    <>
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex items-start gap-3 rounded-xl border border-border bg-white p-4"
        >
          <Skeleton variant="rounded" width={6} height={48} className="mt-1 rounded-full" />
          <div className="flex-1 min-w-0 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <Skeleton variant="rounded" width={70} height={18} />
              <Skeleton variant="text" width={80} height={12} />
            </div>
            <Skeleton variant="text" width="70%" height={18} />
            <Skeleton variant="text" width="100%" height={14} />
            <Skeleton variant="rounded" width={72} height={20} />
          </div>
        </div>
      ))}
    </>
  );
}
