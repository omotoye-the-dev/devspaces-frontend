import { describe, expect, it } from "vitest";
import type { Discussion } from "@/features/discussions/types/discussions.types";
import type { HistoryEntry } from "@/features/history/types/history.types";
import {
  filterHistoryEntries,
  formatRelativeTime,
  mapDiscussionToHistoryEntry,
  sortNewestFirst,
  summarizeHistory,
} from "@/features/history/utils/historyMappers";

const NOW = Date.UTC(2026, 5, 15, 12);
const MINUTE = 60_000;

describe("formatRelativeTime", () => {
  it("describes recent times in words", () => {
    expect(formatRelativeTime(null, NOW)).toBe("Recently");
    expect(formatRelativeTime(new Date(NOW - 10_000).toISOString(), NOW)).toBe("Just now");
    expect(formatRelativeTime(new Date(NOW - MINUTE).toISOString(), NOW)).toBe("1 minute ago");
    expect(formatRelativeTime(new Date(NOW - 3 * 60 * MINUTE).toISOString(), NOW)).toBe(
      "3 hours ago",
    );
    expect(formatRelativeTime(new Date(NOW - 2 * 24 * 60 * MINUTE).toISOString(), NOW)).toBe(
      "2 days ago",
    );
  });

  it("falls back to a date after a week", () => {
    expect(formatRelativeTime("2026-01-05T12:00:00Z", NOW)).toBe("Jan 5, 2026");
  });
});

describe("mapDiscussionToHistoryEntry", () => {
  it("shortens long content and fills defaults", () => {
    const entry = mapDiscussionToHistoryEntry(
      {
        id: "d1",
        title: "T",
        content: "x".repeat(250),
        createdAt: new Date(NOW).toISOString(),
      } as unknown as Discussion,
      0,
    );
    expect(entry.description).toBe(`${"x".repeat(200)}...`);
    expect(entry.author).toBe("DevSpace member");
    expect(entry.category).toBe("General");
    expect(entry.route).toBe("/discussions");
  });
});

const entries = [
  {
    id: "a",
    type: "article",
    title: "React",
    description: "",
    author: "Ada",
    category: "Web",
    createdAt: "2026-01-01",
  },
  {
    id: "r",
    type: "resource",
    title: "Book",
    description: "Rust intro",
    author: "Bo",
    category: "Lang",
    createdAt: "2026-03-01",
  },
] as HistoryEntry[];

describe("history list helpers", () => {
  it("sorts newest first without mutating the input", () => {
    expect(sortNewestFirst(entries).map((e) => e.id)).toEqual(["r", "a"]);
    expect(entries[0]?.id).toBe("a");
  });

  it("filters by type and search", () => {
    expect(filterHistoryEntries(entries, "article", "").map((e) => e.id)).toEqual(["a"]);
    expect(filterHistoryEntries(entries, "all", "rust").map((e) => e.id)).toEqual(["r"]);
  });

  it("counts entries by type", () => {
    expect(summarizeHistory(entries)).toEqual({
      total: 2,
      articles: 1,
      resources: 1,
      discussions: 0,
    });
  });
});
