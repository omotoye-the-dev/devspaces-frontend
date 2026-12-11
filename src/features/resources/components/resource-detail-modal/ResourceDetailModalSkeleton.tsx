import type { JSX } from "react";
import { Skeleton } from "@/shared/ui";

export function ResourceDetailModalSkeleton(): JSX.Element {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-3/4 rounded-lg" />
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <Skeleton className="h-4 w-32" />
      </div>
      <Skeleton className="h-24 w-full rounded-xl" />
    </div>
  );
}
