import Link from "next/link";
import type { PickupRequest } from "@/types/request";

type Props = {
  customer: PickupRequest["customer"];
};

export default function CustomerPanel({ customer }: Props) {
  const details = [
    { label: "Name", value: customer.name },
    { label: "Phone", value: customer.phone || "Not added" },
    { label: "Email", value: customer.email },
  ];

  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl">Customer</h2>
        <Link
          href={`/admin/customers/${customer.id}`}
          className="flex h-11 items-center rounded-xl border border-edge px-4 text-[15px] font-bold hover:bg-soft"
        >
          View customer
        </Link>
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
