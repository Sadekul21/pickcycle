import type { PickupRequest } from "./request";

type Person = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  createdAt: string;
};

export type Operator = Person & {
  isActive: boolean;
  assignedCount: number;
  openCount: number;
  completedCount: number;
};

export type OperatorDetails = Operator & {
  scheduledCount: number;
  collectedWeight: number;
  requests: PickupRequest[];
};

export type Customer = Person & {
  lastActive: string;
  requestCount: number;
  collectedWeight: number;
  totalPaid: number;
};

export type CustomerDetails = Customer & {
  completedCount: number;
  usualArea: string;
  requests: PickupRequest[];
};
