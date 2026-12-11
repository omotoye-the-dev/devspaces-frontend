import type { JSX } from "react";
import { HiOutlineUserGroup } from "react-icons/hi2";

export function PeopleEmptyState(): JSX.Element {
  return (
    <div className="mt-6 rounded-xl border border-dashed border-border bg-white p-8 text-center">
      <p className="flex items-center justify-center gap-2 text-base font-semibold text-text">
        <HiOutlineUserGroup className="h-5 w-5 text-primary" />
        No people match your filters
      </p>
      <p className="mt-1 text-sm text-text/50">Try another search term or segment.</p>
    </div>
  );
}
