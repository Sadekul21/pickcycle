export type RequestStatus =
  | "REQUESTED"
  | "APPROVED"
  | "REJECTED"
  | "SCHEDULED"
  | "COLLECTED"
  | "AWAITING_PAYMENT"
  | "PAID"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentStatus = "UNPAID" | "PENDING" | "PAID" | "FAILED";

export type RequestItem = {
  category: string;
  name: string;
  pricePerKg: number;
  estimatedWeight: number;
  description: string;
  image: string | null;
  actualWeight: number | null;
  recyclableWeight: number | null;
  nonRecyclableWeight: number | null;
  recyclingCenterId: string | null;
  recyclingCenter: string;
  processingNotes: string;
  processingStatus: "PENDING" | "PROCESSED";
};

export type PickupRequest = {
  _id: string;
  requestNumber: string;
  customer: { id: string; name: string; email: string; phone: string };
  items: RequestItem[];
  address: string;
  area: { id: string; name: string; city: string };
  preferredDate: string;
  preferredSlot: string;
  instructions: string;
  estimatedFee: number;
  finalFee: number | null;
  status: RequestStatus;
  paymentStatus: PaymentStatus;
  operator: { _id: string; name: string; phone: string } | null;
  scheduledDate: string;
  scheduledSlot: string;
  collectedAt: string | null;
  collectionNote: string;
  collectionImage: string | null;
  processedAt: string | null;
  rejectionReason: string;
  history: { status: RequestStatus; date: string }[];
  createdAt: string;
};
