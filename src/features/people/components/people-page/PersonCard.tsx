import type { JSX } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Avatar, Tag } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import type { PeopleProfile, PeopleView } from "@/features/people/types/people.types";

interface PersonCardProps {
  person: PeopleProfile;
  view: PeopleView;
  onOpen: (id: string) => void;
}

function PersonStat({ label, value }: { label: string; value: number }): JSX.Element {
  return (
    <div className="rounded-lg bg-background p-2 text-center">
      <p className="text-[10px] uppercase tracking-[0.14em] text-text/40">{label}</p>
      <p className="mt-1 text-sm font-semibold text-text">{value}</p>
    </div>
  );
}

export function PersonCard({ person, view, onOpen }: PersonCardProps): JSX.Element {
  const isList = view === "list";

  return (
    <button
      type="button"
      onClick={() => onOpen(person.id)}
      className={cn(
        "group w-full rounded-2xl border border-border bg-white p-4 text-left shadow-sm transition-all duration-200 hover:border-primary/30 hover:shadow-md",
        isList && "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
      )}
    >
      <div
        className={cn(
          isList ? "flex min-w-0 items-center gap-3" : "flex items-start justify-between gap-3",
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <Avatar
            src={person.avatarUrl || undefined}
            name={person.name}
            size="lg"
            href={null}
            status={person.status}
          />
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-text">{person.name}</p>
            <p className="truncate text-sm text-text/55">{person.username}</p>
          </div>
        </div>

        <Tag
          variant={person.status === "online" ? "primary" : "neutral"}
          size="sm"
          className={cn(isList && "hidden sm:inline-flex")}
        >
          {person.status === "online" ? "Active" : "Offline"}
        </Tag>
      </div>

      <div
        className={cn(
          isList
            ? "flex flex-1 flex-col gap-3 md:flex-row md:items-center md:justify-between"
            : "mt-4",
        )}
      >
        <div className={cn(isList ? "min-w-0" : "")}>
          <p className="text-sm font-medium text-text">{person.role}</p>
          <p className="mt-1 line-clamp-2 text-sm text-text/55">{person.bio}</p>
        </div>

        <div
          className={cn(
            isList
              ? "flex flex-wrap gap-2 text-xs text-text/55"
              : "mt-4 flex flex-wrap gap-2 text-xs text-text/55",
          )}
        >
          <span className="rounded-full bg-background px-2 py-1">
            {person.followersCount} followers
          </span>
          <span className="rounded-full bg-background px-2 py-1">
            {person.followingCount} following
          </span>
        </div>
      </div>

      <div
        className={cn(
          isList
            ? "mt-4 grid w-full grid-cols-4 gap-2 md:mt-0 md:w-md"
            : "mt-5 grid grid-cols-4 gap-2",
        )}
      >
        <PersonStat label="Articles" value={person.contributions.articlesCount} />
        <PersonStat label="Resources" value={person.contributions.resourcesCount} />
        <PersonStat label="Discuss" value={person.contributions.discussionsCount} />
        <PersonStat label="Total" value={person.contributions.totalContributions} />
      </div>

      <div
        className={cn(
          isList
            ? "mt-4 flex items-center justify-between md:mt-0 md:min-w-40"
            : "mt-5 flex items-center justify-between",
        )}
      >
        <span className="text-sm font-medium text-primary">
          {person.githubUrl ? "View profile" : "Open profile"}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
          <FiArrowRight className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
}
