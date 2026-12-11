import type { JSX } from "react";
import { Avatar, Tag } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { LeaderboardUser } from "@/features/leaderboard/types/leaderboard.types";

interface LeaderboardPodiumProps {
  users: LeaderboardUser[];
}

export function LeaderboardPodium({ users }: LeaderboardPodiumProps): JSX.Element {
  return (
    <section className="mb-6 grid gap-4 md:grid-cols-3">
      {users.map((user, index) => (
        <div
          key={user.id}
          className={cn(
            "rounded-2xl border bg-white p-5 shadow-sm transition-all",
            index === 0 && "border-primary/30 bg-linear-to-br from-primary/5 to-white",
            index === 1 && "border-slate-200",
            index === 2 && "border-amber-200",
          )}
        >
          <div className="flex items-center justify-between">
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full font-bold text-white",
                index === 0 && "bg-primary",
                index === 1 && "bg-slate-500",
                index === 2 && "bg-amber-500",
              )}
            >
              #{index + 1}
            </span>
            <Tag variant={index === 0 ? "primary" : "neutral"} size="sm">
              {user.badge}
            </Tag>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <Avatar
              src={user.avatarUrl}
              name={user.name}
              size="lg"
              href={null}
              className="shrink-0"
            />
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-text">{user.name}</p>
              <p className="truncate text-sm text-text/55">{user.username}</p>
            </div>
          </div>

          <p className="mt-4 text-sm text-text/60">{user.role}</p>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text/40">
              Points
            </p>
            <p className="mt-1 text-2xl font-bold text-text">{user.points.toLocaleString()}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
