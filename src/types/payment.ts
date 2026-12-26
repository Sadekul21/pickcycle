import type { PaymentStatus, PickupRequest } from "./request";

export type Payment = {
  _id: string;
  request: string;
  requestNumber: string;
  amount: number;
  status: PaymentStatus;
  transactionId: string;
  method: string;
  failureReason: string;
  paidAt: string | null;
  createdAt: string;
};

export type PaymentDetails = Omit<Payment, "request"> & {
  request: Pick<PickupRequest, "_id" | "status" | "items">;
};

export type AdminRequest = PickupRequest & {
  payment: Payment | null;
};
