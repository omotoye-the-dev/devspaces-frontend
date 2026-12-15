import { ENDPOINTS } from "@/shared/lib/api/endpoints";
import type { PeopleFilter } from "@/features/people/types/people.types";

export const PEOPLE_ENDPOINTS = [
  ENDPOINTS.PEOPLE.LIST,
  ENDPOINTS.AUTHORS.LIST,
  ENDPOINTS.USERS.LIST,
  ENDPOINTS.USER.LIST,
  ENDPOINTS.USER.ALL,
  ENDPOINTS.USERS.ALL,
];

export const PEOPLE_FILTERS: { id: PeopleFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "recent", label: "Recent" },
];

/** Seeded demo accounts the backend still returns; they are not real members. */
export const HIDDEN_PEOPLE_NAMES = ["jane doe", "liliana dahliarose"];
export const HIDDEN_PEOPLE_USERNAMES = ["janedoe", "lilianadahliarose"];

export const PEOPLE_RECENT_JOIN_WINDOW_MS = 1000 * 60 * 60 * 24 * 30;
