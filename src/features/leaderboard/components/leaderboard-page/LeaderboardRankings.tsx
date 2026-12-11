import type { JSX } from "react";
import { HiOutlineTrophy } from "react-icons/hi2";
import { Avatar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { LeaderboardUser } from "@/features/leaderboard/types/leaderboard.types";

interface LeaderboardRankingsProps {
  users: LeaderboardUser[];
}

export function LeaderboardRankings({ users }: LeaderboardRankingsProps): JSX.Element {
  return (
    <section className="rounded-2xl border border-border bg-white shadow-sm">
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-text/50">Rankings</h2>
          <div className="flex items-center gap-2 text-xs font-medium text-text/50">
            <HiOutlineTrophy className="h-4 w-4 text-primary" />
            {users.length} members
          </div>
        </div>
      </div>

      <div className="divide-y divide-border">
        {users.map((user, index) => (
          <div
            key={user.id}
            className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white",
                  index === 0 && "bg-primary",
                  index === 1 && "bg-slate-500",
                  index === 2 && "bg-amber-500",
                  index > 2 && "bg-slate-200 text-slate-700",
                )}
              >
                {index + 1}
              </div>

              <Avatar
                src={user.avatarUrl}
                name={user.name}
                size="md"
                href={null}
                className="shrink-0"
              />

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-text">{user.name}</p>
                  <span className="text-xs text-text/45">{user.username}</span>
                </div>
                <p className="text-xs text-text/50">{user.role}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <div className="rounded-lg bg-background px-2.5 py-1.5 text-center">
                <p className="text-[10px] uppercase tracking-[0.16em] text-text/40">Points</p>
                <p className="mt-1 text-sm font-semibold text-text">{user.points}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-base font-semibold text-text">No members match your search.</p>
          <p className="mt-1 text-sm text-text/50">Try another name or role.</p>
        </div>
      )}
    </section>
  );
}
