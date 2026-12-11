import type { JSX } from "react";
import { Skeleton } from "@/shared/ui";

export function LeaderboardSkeleton(): JSX.Element {
  return (
    <>
      <section className="mb-6 grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-border bg-white p-5 shadow-sm space-y-5"
          >
            <div className="flex items-center justify-between">
              <Skeleton variant="circular" width={32} height={32} />
              <Skeleton variant="rounded" width={70} height={20} />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton variant="circular" width={48} height={48} />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton variant="text" width="70%" height={18} />
                <Skeleton variant="text" width="50%" height={14} />
              </div>
            </div>
            <Skeleton variant="text" width="40%" height={14} />
            <div className="space-y-1.5">
              <Skeleton variant="text" width={50} height={11} />
              <Skeleton variant="text" width={80} height={24} />
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-border bg-white shadow-sm divide-y divide-border">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center gap-3 px-4 py-4">
            <Skeleton variant="circular" width={36} height={36} />
            <Skeleton variant="circular" width={36} height={36} />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton variant="text" width="40%" height={14} />
              <Skeleton variant="text" width="25%" height={12} />
            </div>
            <Skeleton variant="rounded" width={70} height={32} />
          </div>
        ))}
      </section>
    </>
  );
}
