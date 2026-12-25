import Link from "next/link";
import { Check } from "lucide-react";
import { PaymentBadge, StatusBadge } from "@/components/shared/StatusBadge";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
  onStartAgain: () => void;
};

export default function RequestSent({ request, onStartAgain }: Props) {
  return (
    <div
      role="status"
      className="rounded-2xl bg-forest px-5 py-8 text-soft md:px-9 md:py-11"
    >
      <span className="flex size-17 items-center justify-center rounded-full bg-lime text-forest">
        <Check size={36} strokeWidth={2.6} />
      </span>
      <h2 className="mt-6 text-[34px] md:text-[38px]">Request sent</h2>
      <p className="mt-2.5 max-w-[460px] text-[17px] text-haze">
        Your request number is{" "}
        <b className="whitespace-nowrap text-lime">{request.requestNumber}</b>.
        An admin will review it next.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <StatusBadge status={request.status} />
        <PaymentBadge status={request.paymentStatus} />
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/dashboard/requests"
          className="btn btn-primary h-12 px-5 text-[15px]"
        >
          View my requests
        </Link>
        <button
          type="button"
          onClick={onStartAgain}
          className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-pine"
        >
          Start another
        </button>
      </div>
    </div>
  );
}
