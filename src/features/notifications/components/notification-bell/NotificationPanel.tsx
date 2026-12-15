import type { JSX } from "react";
import { HiOutlineBell } from "react-icons/hi";
import { Button, Skeleton } from "@/shared/ui";
import type { NotificationsState } from "@/features/notifications/hooks/useNotifications";
import { NotificationListItem } from "@/features/notifications/components/notification-bell/NotificationListItem";

interface NotificationPanelProps {
  state: NotificationsState;
}

export function NotificationPanel({ state }: NotificationPanelProps): JSX.Element {
  const { items, isLoading, error } = state;

  return (
    <div
      role="dialog"
      aria-label="Notifications"
      className="absolute right-0 top-full mt-2 z-50 w-[min(24rem,calc(100vw-2rem))] bg-white border border-border rounded-xl shadow-xl overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h2 className="text-sm font-bold text-text">Notifications</h2>
        <button
          type="button"
          onClick={() => void state.handleMarkAllRead()}
          disabled={state.unreadCount === 0}
          className="text-xs font-semibold text-primary hover:underline disabled:text-text/30 disabled:no-underline disabled:cursor-not-allowed cursor-pointer"
        >
          Mark all as read
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto hover-scrollbar">
        {isLoading ? (
          <div className="p-4 space-y-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex gap-3">
                <Skeleton variant="circular" width={36} height={36} />
                <div className="flex-1 space-y-2">
                  <Skeleton variant="text" width="70%" height={12} />
                  <Skeleton variant="text" width="100%" height={10} />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-6 text-center space-y-3">
            <p className="text-xs text-rose-600 font-medium">{error}</p>
            <Button variant="outline" size="sm" onClick={() => state.setOpen(false)}>
              Close
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2">
            <HiOutlineBell className="w-8 h-8 mx-auto text-text/20" />
            <p className="text-sm font-semibold text-text/70">You're all caught up</p>
            <p className="text-xs text-text/50">New notifications will show up here.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border/60">
            {items.map((n) => (
              <NotificationListItem
                key={n.id}
                notification={n}
                onOpen={() => void state.handleOpenNotification(n)}
                onDelete={() => void state.handleDelete(n)}
              />
            ))}
          </ul>
        )}

        {!isLoading && !error && state.hasNext && (
          <div className="p-3 border-t border-border/60 text-center">
            <Button
              variant="outline"
              size="sm"
              isLoading={state.isLoadingMore}
              onClick={() => void state.handleLoadMore()}
            >
              Load more
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
