import type { Metadata } from "next";
import OperatorManager from "@/components/admin/OperatorManager";
import LoadError from "@/components/dashboard/LoadError";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { Operator } from "@/types/people";

export const metadata: Metadata = {
  title: "Manage Operators",
};

export default async function AdminOperatorsPage() {
  await requireRole("admin");
  const { data } = await getFromApi<Operator[]>("/admin/operators");

  if (!data) return <LoadError title="Operators" />;
  return <OperatorManager operators={data} />;
}
