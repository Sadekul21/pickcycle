"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  CalendarDays,
  Check,
  CreditCard,
  List,
  RefreshCw,
  Truck,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import EmptyState from "@/components/dashboard/EmptyState";
import PageTitle from "@/components/dashboard/PageTitle";
import MessageBox from "@/components/shared/MessageBox";
import Pagination from "@/components/shared/Pagination";
import { apiFetch } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { Notification } from "@/types/notification";

type Props = {
  notifications: Notification[];
  requestsPath: string;
};

const perPage = 10;

const icons = {
  REQUESTED: List,
  APPROVED: Check,
  ASSIGNED: Truck,
  REJECTED: X,
  CANCELLED: X,
  SCHEDULED: CalendarDays,
  COLLECTED: Truck,
  AWAITING_PAYMENT: CreditCard,
  PAID: CreditCard,
  COMPLETED: RefreshCw,
};

export default function NotificationList({
  notifications,
  requestsPath,
}: Props) {
  const router = useRouter();
  const [readIds, setReadIds] = useState<string[]>([]);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [page, setPage] = useState(1);
  const [saving, setSaving] = useState(false);

  const items = notifications.map((item) => ({
    ...item,
    isRead: item.isRead || readIds.includes(item._id),
  }));
  const unreadItems = items.filter((item) => !item.isRead);
  const shownItems = onlyUnread ? unreadItems : items;
  const totalPages = Math.max(1, Math.ceil(shownItems.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const visibleItems = shownItems.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const updateRead = async (path: string, ids: string[]) => {
    await apiFetch(path, { method: "PATCH" });
    setReadIds((current) => [...current, ...ids]);
    window.dispatchEvent(new Event("notifications-read"));
    router.refresh();
  };

  const openNotification = (item: Notification) => {
    if (item.isRead) return;
    updateRead(`/notifications/${item._id}/read`, [item._id]).catch(() => {});
  };

  const readAll = async () => {
    setSaving(true);
    try {
      await updateRead(
        "/notifications/read-all",
        notifications.map(({ _id }) => _id)
      );
    } catch (error) {
      toast.error((error as Error).message);
    }
    setSaving(false);
  };

  const showTab = (unread: boolean) => {
    setOnlyUnread(unread);
    setPage(1);
  };

  if (notifications.length === 0) {
    return (
      <>
        <PageTitle>Notifications</PageTitle>
        <EmptyState
          icon={Bell}
          title="You’re all caught up"
          text="New updates about your requests will show up here."
        />
      </>
    );
  }

  const tabs = [
    { label: "All", unread: false },
    { label: `Unread, ${unreadItems.length}`, unread: true },
  ];

  return (
    <>
      <PageTitle
        actions={
          unreadItems.length > 0 && (
            <button
              type="button"
              onClick={readAll}
              disabled={saving}
              className="h-12 cursor-pointer rounded-xl border border-edge bg-white px-5 text-[15px] font-bold hover:bg-soft"
            >
              {saving ? "Saving..." : "Mark all as read"}
            </button>
          )
        }
      >
        Notifications
      </PageTitle>

      <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
        <div className="mb-3.5 flex flex-wrap gap-2.5">
          {tabs.map(({ label, unread }) => (
            <button
              key={label}
              type="button"
              onClick={() => showTab(unread)}
              aria-pressed={onlyUnread === unread}
              className={`h-11 cursor-pointer rounded-xl border px-5 text-[15px] font-bold ${
                onlyUnread === unread
                  ? "border-forest bg-forest text-soft"
                  : "border-edge bg-white hover:bg-soft"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {visibleItems.length === 0 ? (
          <MessageBox
            title="Nothing unread"
            text="You have read all your notifications."
          />
        ) : (
          <ul>
            {visibleItems.map((item) => {
              const Icon = icons[item.type];
              return (
                <li key={item._id} className="border-t border-line">
                  <Link
                    href={
                      item.request
                        ? `${requestsPath}/${item.request}`
                        : requestsPath
                    }
                    onClick={() => openNotification(item)}
                    className={`flex items-start gap-4 px-3 py-4 ${
                      item.isRead ? "hover:bg-soft" : "bg-mint/35"
                    }`}
                  >
                    <span
                      className={`flex size-11.5 shrink-0 items-center justify-center rounded-full ${
                        item.isRead ? "bg-line" : "bg-mint"
                      }`}
                    >
                      <Icon size={21} />
                    </span>
                    <span className="min-w-0 flex-1 wrap-anywhere">
                      <b className="block">{item.title}</b>
                      <span className="block text-[15px]">{item.text}</span>
                      <span className="mt-0.5 block text-sm text-muted">
                        {formatDate(item.createdAt, "short")},{" "}
                        {formatTime(item.createdAt)}
                      </span>
                    </span>
                    {!item.isRead && (
                      <span
                        role="img"
                        aria-label="Unread"
                        className="mt-2 size-2.75 shrink-0 rounded-full bg-orange"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {totalPages > 1 && (
          <div className="mt-4 flex justify-end">
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onChange={setPage}
            />
          </div>
        )}
      </section>
    </>
  );
}
