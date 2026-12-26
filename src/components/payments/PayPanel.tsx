import Link from "next/link";
import FormError from "@/components/shared/FormError";
import { formatPrice } from "@/lib/format";
import type { PickupRequest } from "@/types/request";
import PayButton from "./PayButton";

type Props = {
  request: PickupRequest;
};

export const smallestPayment = 2;

export default function PayPanel({ request }: Props) {
  const { paymentStatus } = request;
  const fee = request.finalFee ?? 0;

  return (
    <>
      {paymentStatus === "FAILED" && (
        <FormError>
          Your last payment didn’t go through. Nothing was charged.
        </FormError>
      )}
      {paymentStatus === "PENDING" && (
        <div className="rounded-xl bg-ice px-4 py-3.5 text-[15px]">
          <p className="font-semibold">Your last payment isn’t confirmed yet.</p>
          <Link
            href={`/payment/${request._id}`}
            className="inline-flex min-h-11 items-center font-bold underline underline-offset-3"
          >
            Check status
          </Link>
        </div>
      )}

      <section className="rounded-2xl bg-forest p-6 text-soft">
        <h2 className="text-base font-semibold text-haze">
          Final fee for {request.requestNumber}
        </h2>
        <p className="mb-4.5 text-[44px] leading-tight font-extrabold tracking-tight">
          {formatPrice(fee)}
        </p>
        {fee < smallestPayment ? (
          <p className="text-haze">
            Card payments start from {formatPrice(smallestPayment)}. Please
            contact us to pay this fee.
          </p>
        ) : (
          <>
            <PayButton requestId={request._id} className="w-full">
              Pay now
            </PayButton>
            <p className="mt-3.5 text-sm text-haze">
              You’ll go to Stripe’s secure checkout. We confirm the payment
              before updating your request.
            </p>
          </>
        )}
      </section>
    </>
  );
}
