import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import EditCategoryButton from "@/components/admin/EditCategoryButton";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import ActiveBadge from "@/components/shared/ActiveBadge";
import MessageBox from "@/components/shared/MessageBox";
import { formatCount, formatDate, formatPrice } from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { AdminCategory } from "@/types/category";

export const metadata: Metadata = {
  title: "Category Details",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CategoryDetailsPage({ params }: Props) {
  await requireRole("admin");
  const { id } = await params;
  const { data: category, status } = await getFromApi<AdminCategory>(
    `/admin/categories/${encodeURIComponent(id)}`
  );

  const backLink = (
    <Link
      href="/admin/categories"
      className="flex h-12 items-center gap-2 rounded-xl border border-edge bg-white px-4.5 text-[15px] font-bold hover:bg-soft"
    >
      <ChevronLeft size={18} /> All categories
    </Link>
  );

  if (status === 404) {
    return (
      <>
        <PageTitle actions={backLink}>Category details</PageTitle>
        <MessageBox
          title="Category not found"
          text="It may have been deleted, or the link is wrong."
        />
      </>
    );
  }
  if (!category) return <LoadError title="Category details" />;

  const details = [
    { label: "Price per kg", value: formatPrice(category.pricePerKg) },
    { label: "Status", value: <ActiveBadge active={category.isActive} /> },
    {
      label: "Used in",
      value: category.requestCount
        ? formatCount(category.requestCount, "request")
        : "Never used",
    },
    { label: "Description", value: category.description },
    { label: "Accepted items", value: category.examples.join(", ") || "None" },
  ];

  const prices = category.priceHistory.length
    ? category.priceHistory.toReversed()
    : [{ price: category.pricePerKg, date: category.createdAt }];

  return (
    <>
      <PageTitle
        actions={
          <>
            {backLink}
            <EditCategoryButton category={category} />
          </>
        }
      >
        {category.name}
      </PageTitle>

      <div className="grid items-start gap-4 xl:grid-cols-[1.9fr_1fr]">
        <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
          <div className="relative mb-5.5 aspect-2/1 overflow-hidden rounded-xl">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(min-width: 1280px) 640px, 100vw"
              className="object-cover"
            />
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

        <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
          <h2 className="mb-3 text-xl">Price changes</h2>
          <ul>
            {prices.map(({ price, date }) => (
              <li
                key={date}
                className="flex justify-between gap-4 border-t border-line py-3"
              >
                <span>{formatDate(date, "short")}</span>
                <b>{formatPrice(price)}</b>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">
            Older requests keep the price they were booked at.
          </p>
        </section>
      </div>
    </>
  );
}
