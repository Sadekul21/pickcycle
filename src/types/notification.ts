import type { RequestStatus } from "./request";

export type Notification = {
  _id: string;
  request: string | null;
  type: RequestStatus | "ASSIGNED";
  title: string;
  text: string;
  isRead: boolean;
  createdAt: string;
};
