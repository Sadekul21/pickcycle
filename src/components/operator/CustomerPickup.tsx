import { Phone } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { PickupRequest } from "@/types/request";

type Props = {
  request: PickupRequest;
};

export default function CustomerPickup({ request }: Props) {
  const { customer, area } = request;

  const details = [
    { label: "Customer", value: customer.name },
    { label: "Phone", value: customer.phone || "Not added" },
    {
      label: "Address",
      value: `${request.address}, ${area.name}, ${area.city}`,
    },
    {
      label: "Preferred time",
      value: `${formatDate(request.preferredDate)}, ${request.preferredSlot}`,
    },
    { label: "Instructions", value: request.instructions || "None" },
  ];

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl">Customer and pickup</h2>
        {customer.phone && (
          <a
            href={`tel:${customer.phone.replace(/[^\d+]/g, "")}`}
            className="flex h-11 shrink-0 items-center gap-2 rounded-xl border border-edge px-4 text-[15px] font-bold hover:bg-soft"
          >
            <Phone size={18} /> Call
          </a>
        )}
      </div>
      <dl className="grid gap-x-6 gap-y-4.5 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
        {details.map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-0.5 font-bold break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
