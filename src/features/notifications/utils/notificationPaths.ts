import type { NotificationItem } from "@/features/notifications/types/notifications.types";

const MAX_BADGE_COUNT = 99;

/** Where clicking a notification goes: its own link, then its target, then the actor's profile. */
export function getNotificationPath(n: NotificationItem): string | null {
  if (n.targetUrl?.startsWith("/")) return n.targetUrl;

  if (n.targetId) {
    switch (n.targetType?.toLowerCase()) {
      case "post":
      case "article":
        return `/articles/${n.targetSlug || n.targetId}`;
      case "resource":
        return `/resources/${n.targetId}`;
      case "discussion":
        return `/discussions/${n.targetId}`;
      case "user":
      case "profile":
        return `/profile/${n.targetId}`;
    }
  }

  const actorId = n.actor?.userId ?? n.actor?.id;
  return actorId ? `/profile/${actorId}` : null;
}

export function formatUnreadBadge(count: number): string {
  return count > MAX_BADGE_COUNT ? `${MAX_BADGE_COUNT}+` : String(count);
}

export function mergeNewNotifications(
  current: NotificationItem[],
  incoming: NotificationItem[],
): NotificationItem[] {
  const seen = new Set(current.map((n) => n.id));
  return [...current, ...incoming.filter((n) => !seen.has(n.id))];
}
