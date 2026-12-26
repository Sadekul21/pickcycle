import type { Metadata } from "next";
import OperatorActions from "@/components/admin/OperatorActions";
import PersonCard from "@/components/admin/PersonCard";
import PersonRequests from "@/components/admin/PersonRequests";
import BackLink from "@/components/dashboard/BackLink";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import StatCard from "@/components/dashboard/StatCard";
import ActiveBadge from "@/components/shared/ActiveBadge";
import MessageBox from "@/components/shared/MessageBox";
import { formatDate, formatNumber } from "@/lib/format";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { OperatorDetails } from "@/types/people";

export const metadata: Metadata = {
  title: "Operator Details",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function OperatorDetailsPage({ params }: Props) {
  await requireRole("admin");
  const { id } = await params;
  const { data: operator, status } = await getFromApi<OperatorDetails>(
    `/admin/operators/${encodeURIComponent(id)}`
  );

  const backLink = <BackLink href="/admin/operators">All operators</BackLink>;

  if (status === 404) {
    return (
      <>
        <PageTitle actions={backLink}>Operator details</PageTitle>
        <MessageBox
          title="Operator not found"
          text="The account may have been deleted, or the link is wrong."
        />
      </>
    );
  }
  if (!operator) return <LoadError title="Operator details" />;

  return (
    <>
      <PageTitle actions={backLink}>{operator.name}</PageTitle>

      <div className="grid items-start gap-4 xl:grid-cols-[2.6fr_1fr]">
        <div className="grid min-w-0 gap-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Assigned" value={operator.assignedCount} />
            <StatCard label="Scheduled" value={operator.scheduledCount} />
            <StatCard
              label="Completed"
              value={operator.completedCount}
              style="border-mint bg-mint"
            />
            <StatCard
              label="Collected"
              value={formatNumber(operator.collectedWeight)}
              unit="kg"
            />
          </div>
          <PersonRequests
            title="Assigned requests"
            requests={operator.requests}
            showCustomer
          />
        </div>

        <PersonCard
          name={operator.name}
          image={operator.image}
          details={[
            {
              label: "Status",
              value: <ActiveBadge active={operator.isActive} />,
            },
            { label: "Email", value: operator.email },
            { label: "Phone", value: operator.phone },
            { label: "Added", value: formatDate(operator.createdAt) },
          ]}
        >
          <OperatorActions operator={operator} />
        </PersonCard>
      </div>
    </>
  );
}
