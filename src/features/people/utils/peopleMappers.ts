import type {
  PeopleApiUser,
  PeopleEnvelope,
  PeopleFilter,
  PeopleProfile,
} from "@/features/people/types/people.types";
import {
  HIDDEN_PEOPLE_NAMES,
  HIDDEN_PEOPLE_USERNAMES,
  PEOPLE_RECENT_JOIN_WINDOW_MS,
} from "@/features/people/constants/people.constants";

function normalizePeople(list: unknown): PeopleApiUser[] {
  if (!Array.isArray(list)) return [];

  return list.filter((item): item is PeopleApiUser => {
    return !!item && typeof item === "object" && "userId" in item;
  });
}

export function extractPeopleUsers(payload: unknown): PeopleApiUser[] {
  if (!payload || typeof payload !== "object") return [];

  const envelope = payload as PeopleEnvelope;

  if (envelope.data && typeof envelope.data === "object") {
    const nested = envelope.data as Record<string, unknown>;

    if (Array.isArray(nested.people)) {
      return normalizePeople(nested.people);
    }

    if (Array.isArray(nested.items)) return normalizePeople(nested.items);
    if (Array.isArray(nested.users)) return normalizePeople(nested.users);
    if (Array.isArray(nested.results)) return normalizePeople(nested.results);
    if (Array.isArray(nested.authors)) return normalizePeople(nested.authors);
    if (Array.isArray(nested.members)) return normalizePeople(nested.members);
  }

  if (Array.isArray(payload)) return normalizePeople(payload);

  return [];
}

export function isHiddenPerson(person: PeopleApiUser): boolean {
  const normalizedName = [person.firstName, person.lastName]
    .filter(Boolean)
    .join(" ")
    .trim()
    .toLowerCase();
  const username = (person.username || "").trim().toLowerCase();

  return HIDDEN_PEOPLE_NAMES.includes(normalizedName) || HIDDEN_PEOPLE_USERNAMES.includes(username);
}

export function toPeopleProfile(person: PeopleApiUser): PeopleProfile {
  const fullName =
    person.fullName?.trim() ||
    [person.firstName, person.lastName].filter(Boolean).join(" ").trim() ||
    person.username ||
    "Community Member";

  return {
    id: person.userId || "",
    name: fullName,
    username: person.username ? `@${person.username}` : "@member",
    role: person.role || "Member",
    bio: person.bio || "Community member",
    status: person.hasActiveSession ? "online" : "offline",
    avatarUrl: person.avatarUrl ?? null,
    joinedAt: person.joinedAt ?? undefined,
    contributions: {
      articlesCount: person.contributions?.articlesCount ?? 0,
      resourcesCount: person.contributions?.resourcesCount ?? 0,
      discussionsCount: person.contributions?.discussionsCount ?? 0,
      totalContributions: person.contributions?.totalContributions ?? 0,
    },
    followersCount: person.stats?.followersCount ?? 0,
    followingCount: person.stats?.followingCount ?? 0,
    githubUrl: person.socialLinks?.githubUrl ?? null,
  };
}

export function filterPeople(
  people: PeopleProfile[],
  activeFilter: PeopleFilter,
  search: string,
  now: number,
): PeopleProfile[] {
  const query = search.trim().toLowerCase();

  return people.filter((person) => {
    const joinedAtTime = person.joinedAt ? new Date(person.joinedAt).getTime() : 0;

    const isActiveMatch =
      activeFilter === "all" ||
      (activeFilter === "active" && person.status === "online") ||
      (activeFilter === "recent" &&
        Number.isFinite(joinedAtTime) &&
        now - joinedAtTime < PEOPLE_RECENT_JOIN_WINDOW_MS);

    const matchesQuery =
      query.length === 0 ||
      person.name.toLowerCase().includes(query) ||
      person.username.toLowerCase().includes(query) ||
      person.role.toLowerCase().includes(query) ||
      person.bio.toLowerCase().includes(query) ||
      (person.githubUrl ? person.githubUrl.toLowerCase().includes(query) : false);

    return isActiveMatch && matchesQuery;
  });
}
