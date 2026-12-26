import type { Metadata } from "next";
import NotificationsView from "@/components/notifications/NotificationsView";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "Notifications",
};

export default async function OperatorNotificationsPage() {
  await requireRole("operator");
  return <NotificationsView requestsPath="/operator/requests" />;
}
