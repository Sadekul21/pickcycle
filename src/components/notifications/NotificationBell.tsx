import Link from "next/link";
import { Bell } from "lucide-react";

type Props = {
  href: string;
  unread: number;
  className: string;
};

export default function NotificationBell({ href, unread, className }: Props) {
  return (
    <Link
      href={href}
      aria-label={
        unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
      }
      className={`relative flex shrink-0 items-center justify-center rounded-xl ${className}`}
    >
      <Bell size={20} />
      {unread > 0 && (
        <span className="absolute top-2 right-2 size-3 rounded-full border-2 border-white bg-orange" />
      )}
    </Link>
  );
}
