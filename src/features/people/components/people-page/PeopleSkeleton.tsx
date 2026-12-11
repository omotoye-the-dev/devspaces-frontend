import type { JSX } from "react";
import { Skeleton } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { PeopleView } from "@/features/people/types/people.types";

interface PeopleSkeletonProps {
  view: PeopleView;
}

export function PeopleSkeleton({ view }: PeopleSkeletonProps): JSX.Element {
  return (
    <section
      className={cn(
        view === "grid" ? "grid gap-4 md:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-4",
      )}
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "rounded-2xl border border-border bg-white p-4 shadow-sm",
            view === "list" && "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
          )}
        >
          <div className="flex items-center gap-3">
            <Skeleton variant="circular" width={48} height={48} />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton variant="text" width="60%" height={16} />
              <Skeleton variant="text" width="40%" height={13} />
            </div>
          </div>

          <div className={cn(view === "list" ? "flex-1 space-y-2" : "mt-4 space-y-2")}>
            <Skeleton variant="text" width="30%" height={13} />
            <Skeleton variant="text" width="90%" height={13} />
          </div>

          <div
            className={cn(
              view === "list"
                ? "grid w-full grid-cols-4 gap-2 md:w-md"
                : "mt-5 grid grid-cols-4 gap-2",
            )}
          >
            {Array.from({ length: 4 }).map((__, statIndex) => (
              <Skeleton key={statIndex} variant="rounded" height={44} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
