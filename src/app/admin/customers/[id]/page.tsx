import type { Metadata } from "next";
import PersonCard from "@/components/admin/PersonCard";
import PersonRequests from "@/components/admin/PersonRequests";
import BackLink from "@/components/dashboard/BackLink";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import StatCard from "@/components/dashboard/StatCard";
import MessageBox from "@/components/shared/MessageBox";
import { formatDate, formatNumber, formatPrice } from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { CustomerDetails } from "@/types/people";

export const metadata: Metadata = {
  title: "Customer Details",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CustomerDetailsPage({ params }: Props) {
  await requireRole("admin");
  const { id } = await params;
  const { data: customer, status } = await getFromApi<CustomerDetails>(
    `/admin/customers/${encodeURIComponent(id)}`
  );

  const backLink = <BackLink href="/admin/customers">All customers</BackLink>;

  if (status === 404) {
    return (
      <>
        <PageTitle actions={backLink}>Customer details</PageTitle>
        <MessageBox
          title="Customer not found"
          text="The account may have been deleted, or the link is wrong."
        />
      </>
    );
  }
  if (!customer) return <LoadError title="Customer details" />;

  return (
    <>
      <PageTitle actions={backLink}>{customer.name}</PageTitle>

      <div className="grid items-start gap-4 xl:grid-cols-[2.6fr_1fr]">
        <div className="grid min-w-0 gap-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Requests" value={customer.requestCount} />
            <StatCard
              label="Completed"
              value={customer.completedCount}
              style="border-mint bg-mint"
            />
            <StatCard
              label="Collected"
              value={formatNumber(customer.collectedWeight)}
              unit="kg"
            />
            <StatCard
              label="Paid"
              value={formatPrice(customer.totalPaid)}
              style="border-ice bg-ice"
            />
          </div>
          <PersonRequests title="Requests" requests={customer.requests} />
        </div>

        <PersonCard
          name={customer.name}
          image={customer.image}
          details={[
            { label: "Email", value: customer.email },
            { label: "Phone", value: customer.phone || "Not added" },
            { label: "Usual area", value: customer.usualArea || "None yet" },
            { label: "Member since", value: formatDate(customer.createdAt) },
          ]}
        />
      </div>
    </>
  );
}
