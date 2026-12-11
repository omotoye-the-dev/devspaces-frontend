import { useRef, type JSX } from "react";
import { HiOutlineBell } from "react-icons/hi";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/utils/cn";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { formatUnreadBadge } from "@/features/notifications/utils/notificationPaths";
import { NotificationPanel } from "@/features/notifications/components/notification-bell/NotificationPanel";

export interface NotificationBellProps {
  className?: string;
}

export function NotificationBell({ className }: NotificationBellProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const notifications = useNotifications();
  const { open, setOpen, unreadCount } = notifications;

  useClickOutside(containerRef, open, () => setOpen(false));

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications"}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((state) => !state)}
        className="relative inline-flex items-center justify-center p-2 rounded-md text-text/80 hover:bg-slate-100 transition-colors shrink-0"
      >
        <HiOutlineBell className="w-6 h-6" />

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-4.5 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white bg-blue-500 rounded-full">
            {formatUnreadBadge(unreadCount)}
          </span>
        )}
      </Button>

      {open && <NotificationPanel state={notifications} />}
    </div>
  );
}

export default NotificationBell;
