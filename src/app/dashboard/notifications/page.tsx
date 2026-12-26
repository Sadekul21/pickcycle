import type { Metadata } from "next";
import NotificationsView from "@/components/notifications/NotificationsView";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "Notifications",
};

export default async function CustomerNotificationsPage() {
  await requireRole("customer");
  return <NotificationsView requestsPath="/dashboard/requests" />;
}
