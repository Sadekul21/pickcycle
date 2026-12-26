import type { Metadata } from "next";
import { UsersRound } from "lucide-react";
import CustomerList from "@/components/admin/CustomerList";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadError from "@/components/dashboard/LoadError";
import PageTitle from "@/components/dashboard/PageTitle";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { Customer } from "@/types/people";

export const metadata: Metadata = {
  title: "Customers",
};

export default async function AdminCustomersPage() {
  await requireRole("admin");
  const { data } = await getFromApi<Customer[]>("/admin/customers");

  if (!data) return <LoadError title="Customers" />;

  return (
    <>
      <PageTitle>Customers</PageTitle>
      {data.length === 0 ? (
        <EmptyState
          icon={UsersRound}
          title="No customers yet"
          text="People who register will show up here."
        />
      ) : (
        <CustomerList customers={data} />
      )}
    </>
  );
}
