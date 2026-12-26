import LoadError from "@/components/dashboard/LoadError";
import { getFromApi } from "@/lib/serverApi";
import type { Notification } from "@/types/notification";
import NotificationList from "./NotificationList";

type Props = {
  requestsPath: string;
};

export default async function NotificationsView({ requestsPath }: Props) {
  const { data } = await getFromApi<Notification[]>("/notifications");

  if (!data) return <LoadError title="Notifications" />;
  return <NotificationList notifications={data} requestsPath={requestsPath} />;
}
