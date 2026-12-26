import Link from "next/link";
import { formatDate, formatPrice } from "@/lib/format";
import { getWeighedFee } from "@/lib/requests";
import type { PickupRequest } from "@/types/request";
import ChangeTime from "./ChangeTime";
import ConfirmFee from "./ConfirmFee";
import ScheduleForm from "./ScheduleForm";

type Props = {
  request: PickupRequest;
  today: string;
};

const panelClass = "rounded-2xl border border-line bg-white p-4.5 md:p-6";

const getMessage = (request: PickupRequest) => {
  const { name } = request.customer;
  const fee = formatPrice(request.finalFee ?? 0);

  switch (request.status) {
    case "AWAITING_PAYMENT":
      return {
        title: "Waiting for payment",
        text: `${name} has been asked to pay ${fee}. You can record recycling after that.`,
        style: "bg-ice",
      };
    case "COMPLETED":
      return {
        title: "Completed",
        text: `${name} can see the recycling results now.`,
        style: "bg-mint",
      };
    default:
      return {
        title: "No pickup needed",
        text: `This request was ${request.status === "REJECTED" ? "rejected" : "cancelled"} before collection.`,
        style: "bg-line",
      };
  }
};

export default function OperatorPanel({ request, today }: Props) {
  if (request.status === "APPROVED") {
    return (
      <section className={panelClass}>
        <h2 className="mb-4 text-xl">Confirm the pickup time</h2>
        <ScheduleForm request={request} today={today} />
      </section>
    );
  }

  if (request.status === "SCHEDULED") {
    return (
      <>
        <section className="rounded-2xl bg-ice p-6">
          <h2 className="text-[22px] leading-tight">
            Pickup on {formatDate(request.scheduledDate)}
          </h2>
          <p className="mt-2">
            {request.scheduledSlot}, {request.area.name}
          </p>
        </section>
        <section className={panelClass}>
          <h2 className="text-xl">After you collect</h2>
          <p className="mt-2 mb-4.5 text-muted">
            Weigh each material and record it here.
          </p>
          <div className="grid gap-2.5">
            <Link
              href={`/operator/requests/${request._id}/collect`}
              className="btn btn-primary h-13 text-[15px]"
            >
              Record collection
            </Link>
            <ChangeTime request={request} today={today} />
          </div>
        </section>
      </>
    );
  }

  if (request.status === "COLLECTED") {
    return (
      <section className="rounded-2xl bg-forest p-6 text-soft">
        <h2 className="text-[34px] leading-tight">
          {formatPrice(getWeighedFee(request))}
        </h2>
        <p className="mt-2 text-haze">
          The final fee comes from your recorded weights. Confirm it to ask the
          customer for payment.
        </p>
        <ConfirmFee requestId={request._id} />
      </section>
    );
  }

  if (request.status === "PAID") {
    return (
      <section className="rounded-2xl bg-mint p-6">
        <h2 className="text-[22px] leading-tight">Ready to sort</h2>
        <p className="mt-2 break-words">
          {request.customer.name} paid {formatPrice(request.finalFee ?? 0)}. Sort
          the materials and record the results.
        </p>
        <Link
          href={`/operator/recycling/${request._id}`}
          className="btn btn-primary mt-4.5 h-13 w-full text-[15px]"
        >
          Record recycling
        </Link>
      </section>
    );
  }

  const { title, text, style } = getMessage(request);
  return (
    <section className={`rounded-2xl p-6 ${style}`}>
      <h2 className="text-[22px] leading-tight">{title}</h2>
      <p className="mt-2 break-words">{text}</p>
    </section>
  );
}
