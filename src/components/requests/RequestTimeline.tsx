import { formatDate, formatDateTime } from "@/lib/format";
import { isStopped } from "@/lib/requests";
import type { PickupRequest, RequestStatus } from "@/types/request";

type Props = {
  request: PickupRequest;
  forAdmin?: boolean;
  forOperator?: boolean;
};

type Step = {
  title: string;
  date?: string;
  waitingText: string;
};

const getSteps = ({ request, forAdmin, forOperator }: Props): Step[] => {
  const getDate = (status: RequestStatus) =>
    request.history.findLast((item) => item.status === status)?.date;

  const pickupTime = request.scheduledDate
    ? `${formatDate(request.scheduledDate, "short")}, ${request.scheduledSlot}`
    : "";

  return [
    {
      title: "Request submitted",
      date: getDate("REQUESTED"),
      waitingText: "",
    },
    {
      title: "Approved by admin",
      date: getDate("APPROVED"),
      waitingText: forAdmin ? "Waiting for you" : "In review now",
    },
    { title: "Operator assigned", date: getDate("APPROVED"), waitingText: "" },
    {
      title: "Pickup scheduled",
      date: getDate("SCHEDULED"),
      waitingText: forOperator
        ? "Waiting for you"
        : "Waiting for the operator to confirm",
    },
    {
      title: "Waste collected",
      date: getDate("COLLECTED"),
      waitingText: pickupTime,
    },
    {
      title: "Final fee ready",
      date: getDate("AWAITING_PAYMENT"),
      waitingText: forOperator ? "Waiting for you" : "Being confirmed",
    },
    {
      title: "Payment received",
      date: getDate("PAID"),
      waitingText:
        forAdmin || forOperator ? "Waiting for the customer" : "Your turn now",
    },
    {
      title: "Sorted for recycling",
      date: request.processedAt || getDate("COMPLETED"),
      waitingText: "Sorting now",
    },
    {
      title: "Completed",
      date: getDate("COMPLETED"),
      waitingText: "Almost done",
    },
  ];
};

export default function RequestTimeline(props: Props) {
  const { request } = props;
  const stopped = isStopped(request.status);
  let steps = getSteps(props);

  if (stopped) {
    steps = steps.filter((step) => step.date);
    steps.push({
      title: request.status === "REJECTED" ? "Rejected" : "Cancelled",
      date: request.history.at(-1)?.date,
      waitingText: "",
    });
  }

  const currentIndex = steps.findIndex((step) => !step.date);

  const getDotStyle = (index: number) => {
    if (stopped && index === steps.length - 1) {
      return "bg-rust ring-5 ring-peach";
    }
    if (index === currentIndex) return "bg-orange ring-5 ring-peach";
    if (!steps[index].date) return "border-2 border-edge bg-white";
    if (steps[index].title === "Completed") {
      return "bg-lime ring-3 ring-forest";
    }
    return "bg-forest";
  };

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <h2 className="mb-4 text-xl">Progress</h2>
      <ol>
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const text = index === currentIndex ? step.waitingText : "Not yet";

          return (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex w-5.5 shrink-0 flex-col items-center"
              >
                <span
                  className={`mt-1 size-4.5 shrink-0 rounded-full ${getDotStyle(index)}`}
                />
                {!isLast && (
                  <span
                    className={`my-1 w-[3px] flex-1 ${
                      step.date ? "bg-forest" : "bg-line"
                    }`}
                  />
                )}
              </span>
              <span className={isLast ? "" : "pb-4"}>
                <b className="block">{step.title}</b>
                <span className="text-sm text-muted">
                  {step.date ? formatDateTime(step.date) : text}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
