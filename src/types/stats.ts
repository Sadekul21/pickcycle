import type { RequestStatus } from "./request";

export type StatusCount = {
  status: RequestStatus;
  count: number;
};

export type CustomerStats = {
  statuses: StatusCount[];
  totals: { weight: number; paid: number };
  monthly: { month: string; collections: number; weight: number }[];
};

export type OperatorStats = CustomerStats & {
  categories: { name: string; weight: number }[];
};
