import type { JSX } from "react";
import { HiOutlineTrash } from "react-icons/hi2";
import { Avatar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import { formatTimeAgo } from "@/shared/lib/utils/date";
import type { NotificationItem } from "@/features/notifications/types/notifications.types";

interface NotificationListItemProps {
  notification: NotificationItem;
  onOpen: () => void;
  onDelete: () => void;
}

export function NotificationListItem({
  notification: n,
  onOpen,
  onDelete,
}: NotificationListItemProps): JSX.Element {
  return (
    <li
      className={cn(
        "group relative flex items-start gap-3 px-4 py-3 transition-colors hover:bg-slate-50",
        !n.isRead && "bg-blue-50/50",
      )}
    >
      <button
        type="button"
        onClick={onOpen}
        className="flex flex-1 min-w-0 items-start gap-3 text-left cursor-pointer"
      >
        <Avatar
          size="sm"
          name={n.actor?.fullName ?? n.actor?.username ?? n.title}
          src={n.actor?.avatarUrl ?? undefined}
          alt={n.actor?.username ?? "Notification"}
        />
        <span className="min-w-0 flex-1 space-y-0.5">
          <span className="block text-xs font-semibold text-text truncate">{n.title}</span>
          <span className="block text-xs text-text/70 leading-snug line-clamp-2">{n.message}</span>
          <span className="block text-[10px] text-text/40">{formatTimeAgo(n.createdAt)}</span>
        </span>
      </button>

      <div className="flex flex-col items-center gap-2 shrink-0">
        {!n.isRead && <span className="w-2 h-2 rounded-full bg-blue-500" aria-label="Unread" />}
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete notification"
          className="p-1 rounded-md text-text/30 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100"
        >
          <HiOutlineTrash className="w-4 h-4" />
        </button>
      </div>
    </li>
  );
}
