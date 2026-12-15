import { describe, expect, it } from "vitest";
import {
  extractPeopleUsers,
  filterPeople,
  isHiddenPerson,
  toPeopleProfile,
} from "@/features/people/utils/peopleMappers";
import type { PeopleApiUser } from "@/features/people/types/people.types";

const DAY_MS = 1000 * 60 * 60 * 24;
const NOW = Date.UTC(2026, 0, 31);

function user(overrides: Partial<PeopleApiUser>): PeopleApiUser {
  return { userId: "u1", username: "ada", ...overrides };
}

describe("extractPeopleUsers", () => {
  it("reads the nested people list and drops entries without a userId", () => {
    const payload = { data: { people: [{ userId: "1", username: "a" }, { name: "x" }, null] } };
    expect(extractPeopleUsers(payload).map((u) => u.userId)).toEqual(["1"]);
  });

  it("accepts the other known list keys and a bare array", () => {
    expect(extractPeopleUsers({ data: { members: [{ userId: "m" }] } })).toHaveLength(1);
    expect(extractPeopleUsers([{ userId: "b" }])).toHaveLength(1);
    expect(extractPeopleUsers("nope")).toEqual([]);
  });
});

describe("isHiddenPerson", () => {
  it("hides the seeded demo accounts by name or username", () => {
    expect(isHiddenPerson(user({ firstName: "Jane", lastName: "Doe", username: "x" }))).toBe(true);
    expect(isHiddenPerson(user({ username: " LilianaDahliarose " }))).toBe(true);
    expect(isHiddenPerson(user({ firstName: "Ada" }))).toBe(false);
  });
});

describe("toPeopleProfile", () => {
  it("fills defaults for missing fields", () => {
    const profile = toPeopleProfile(user({ username: "", hasActiveSession: true }));
    expect(profile).toMatchObject({
      name: "Community Member",
      username: "@member",
      role: "Member",
      bio: "Community member",
      status: "online",
      followersCount: 0,
    });
    expect(profile.contributions.totalContributions).toBe(0);
  });
});

describe("filterPeople", () => {
  const people = [
    toPeopleProfile(
      user({ userId: "1", firstName: "Ada", hasActiveSession: true, joinedAt: "2025-01-01" }),
    ),
    toPeopleProfile(
      user({
        userId: "2",
        username: "bo",
        firstName: "Bo",
        role: "Designer",
        joinedAt: new Date(NOW - 5 * DAY_MS).toISOString(),
      }),
    ),
  ];

  it("filters active members", () => {
    expect(filterPeople(people, "active", "", NOW).map((p) => p.id)).toEqual(["1"]);
  });

  it("filters members who joined in the last 30 days", () => {
    expect(filterPeople(people, "recent", "", NOW).map((p) => p.id)).toEqual(["2"]);
  });

  it("searches name, username, role and bio", () => {
    expect(filterPeople(people, "all", " design ", NOW).map((p) => p.id)).toEqual(["2"]);
  });
});
