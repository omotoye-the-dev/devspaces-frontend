import { describe, expect, it } from "vitest";
import type { NotificationItem } from "@/features/notifications/types/notifications.types";
import {
  formatUnreadBadge,
  getNotificationPath,
  mergeNewNotifications,
} from "@/features/notifications/utils/notificationPaths";

const n = (fields: Partial<NotificationItem>): NotificationItem =>
  ({ id: "1", ...fields }) as NotificationItem;

describe("getNotificationPath", () => {
  it("prefers an in-app target URL", () => {
    expect(getNotificationPath(n({ targetUrl: "/saved" }))).toBe("/saved");
  });

  it("builds a path from the target type", () => {
    expect(getNotificationPath(n({ targetType: "Article", targetId: "9", targetSlug: "hi" }))).toBe(
      "/articles/hi",
    );
    expect(getNotificationPath(n({ targetType: "resource", targetId: "9" }))).toBe("/resources/9");
  });

  it("falls back to the actor's profile, then null", () => {
    expect(
      getNotificationPath(
        n({ targetUrl: "https://x.dev", actor: { userId: "u" } } as Partial<NotificationItem>),
      ),
    ).toBe("/profile/u");
    expect(getNotificationPath(n({}))).toBeNull();
  });
});

describe("formatUnreadBadge", () => {
  it("caps at 99+", () => {
    expect(formatUnreadBadge(5)).toBe("5");
    expect(formatUnreadBadge(100)).toBe("99+");
  });
});

describe("mergeNewNotifications", () => {
  it("appends only unseen items", () => {
    expect(
      mergeNewNotifications([n({ id: "a" })], [n({ id: "a" }), n({ id: "b" })]).map((x) => x.id),
    ).toEqual(["a", "b"]);
  });
});
