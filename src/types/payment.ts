import type { PaymentStatus } from "./request";

export type Payment = {
  _id: string;
  requestNumber: string;
  amount: number;
  status: PaymentStatus;
  transactionId: string;
  method: string;
  failureReason: string;
  paidAt: string | null;
  createdAt: string;
};
