import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { HubConnection } from "@microsoft/signalr";
import { toast } from "@/shared/hooks/useToast";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { createNotificationHubConnection } from "@/shared/lib/signalr/signalr";
import {
  deleteNotification,
  getNotifications,
  getUnreadNotificationCount,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/features/notifications/api/notifications.api";
import type { NotificationItem } from "@/features/notifications/types/notifications.types";
import {
  NOTIFICATIONS_PAGE_SIZE,
  UNREAD_COUNT_POLL_MS,
} from "@/features/notifications/constants/notification.constants";
import {
  getNotificationPath,
  mergeNewNotifications,
} from "@/features/notifications/utils/notificationPaths";

/** Unread badge, live updates, paged list and read/delete actions for the notification bell. */
export function useNotifications() {
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState<number>(1);
  const [hasNext, setHasNext] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Keep the badge fresh: on mount, on an interval, and when the tab regains focus
  useEffect(() => {
    let isMounted = true;

    const refresh = (): void => {
      getUnreadNotificationCount()
        .then((count) => {
          if (isMounted) setUnreadCount(count);
        })
        .catch(() => {
          // Non-critical background refresh
        });
    };

    refresh();
    const timer = setInterval(refresh, UNREAD_COUNT_POLL_MS);
    window.addEventListener("focus", refresh);
    return () => {
      isMounted = false;
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;
    let connection: HubConnection | null = null;

    void createNotificationHubConnection().then((conn) => {
      if (isCancelled) return; // unmounted while the library was loading
      connection = conn;
      conn.on("ReceiveNotification", (incoming: NotificationItem) => {
        if (isCancelled || !incoming?.id) return;
        setItems((prev) => (prev.some((n) => n.id === incoming.id) ? prev : [incoming, ...prev]));
        if (!incoming.isRead) setUnreadCount((c) => c + 1);
      });
      conn.start().catch((err: unknown) => {
        if (!isCancelled) console.warn("[SignalR] Failed to connect to notifications hub:", err);
      });
    });

    return () => {
      isCancelled = true;
      if (connection) {
        connection.off("ReceiveNotification");
        void connection.stop().catch(() => {
          // Ignore stop errors on unmount
        });
      }
    };
  }, []);

  // Load the first page each time the panel opens
  useEffect(() => {
    if (!open) return;
    let isMounted = true;

    async function load(): Promise<void> {
      setIsLoading(true);
      setError(null);
      try {
        const [res, count] = await Promise.all([
          getNotifications({ page: 1, pageSize: NOTIFICATIONS_PAGE_SIZE }),
          getUnreadNotificationCount().catch(() => null),
        ]);
        if (!isMounted) return;
        if (count !== null) setUnreadCount(count);
        setItems(res.items);
        setPage(1);
        setHasNext(Boolean(res.pagination?.hasNext));
      } catch (err: unknown) {
        if (isMounted) setError(getApiErrorMessage(err, "Failed to load notifications."));
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void load();

    return () => {
      isMounted = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleLoadMore = async (): Promise<void> => {
    setIsLoadingMore(true);
    try {
      const nextPage = page + 1;
      const res = await getNotifications({ page: nextPage, pageSize: NOTIFICATIONS_PAGE_SIZE });
      setItems((prev) => mergeNewNotifications(prev, res.items));
      setPage(nextPage);
      setHasNext(Boolean(res.pagination?.hasNext));
    } catch (err: unknown) {
      toast.error(getApiErrorMessage(err, "Failed to load more notifications."));
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleOpenNotification = async (n: NotificationItem): Promise<void> => {
    const path = getNotificationPath(n);

    if (!n.isRead) {
      setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)));
      setUnreadCount((c) => Math.max(0, c - 1));
      try {
        await markNotificationRead(n.id);
      } catch {
        setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, isRead: false } : x)));
        setUnreadCount((c) => c + 1);
      }
    }

    if (path) {
      setOpen(false);
      navigate(path);
    }
  };

  const handleMarkAllRead = async (): Promise<void> => {
    const previousItems = items;
    const previousCount = unreadCount;
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);

    try {
      await markAllNotificationsRead();
    } catch (err: unknown) {
      setItems(previousItems);
      setUnreadCount(previousCount);
      toast.error(getApiErrorMessage(err, "Failed to mark notifications as read."));
    }
  };

  const handleDelete = async (n: NotificationItem): Promise<void> => {
    const previousItems = items;
    const previousCount = unreadCount;
    setItems((prev) => prev.filter((x) => x.id !== n.id));
    if (!n.isRead) setUnreadCount((c) => Math.max(0, c - 1));

    try {
      await deleteNotification(n.id);
    } catch (err: unknown) {
      setItems(previousItems);
      setUnreadCount(previousCount);
      toast.error(getApiErrorMessage(err, "Failed to delete notification."));
    }
  };

  return {
    open,
    setOpen,
    unreadCount,
    items,
    hasNext,
    isLoading,
    isLoadingMore,
    error,
    handleLoadMore,
    handleOpenNotification,
    handleMarkAllRead,
    handleDelete,
  };
}

export type NotificationsState = ReturnType<typeof useNotifications>;
