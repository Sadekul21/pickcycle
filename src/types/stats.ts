import type { RequestStatus } from "./request";

export type StatusCount = {
  status: RequestStatus;
  count: number;
};

type Totals = {
  weight: number;
  recycled: number;
  notRecycled: number;
  paid: number;
};

export type CustomerStats = {
  statuses: StatusCount[];
  totals: Totals;
  monthly: { month: string; collections: number; weight: number }[];
};

export type OperatorStats = CustomerStats & {
  categories: { name: string; weight: number }[];
};

export type AdminStats = {
  customers: number;
  operators: number;
  statuses: StatusCount[];
  totals: Totals;
  requests: { month: string; count: number }[];
  revenue: { month: string; revenue: number }[];
  categories: { name: string; weight: number }[];
};

export type ReportStats = {
  monthly: {
    month: string;
    requests: number;
    weight: number;
    revenue: number;
  }[];
  totals: Totals;
  areas: { name: string; pickups: number; weight: number }[];
  centers: { name: string; received: number; recycled: number }[];
};
