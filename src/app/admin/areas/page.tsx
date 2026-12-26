import type { Metadata } from "next";
import AreaManager from "@/components/admin/AreaManager";
import LoadError from "@/components/dashboard/LoadError";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { AdminArea } from "@/types/area";

export const metadata: Metadata = {
  title: "Manage Areas",
};

export default async function AdminAreasPage() {
  await requireRole("admin");
  const { data } = await getFromApi<AdminArea[]>("/admin/areas");

  if (!data) return <LoadError title="Service areas" />;
  return <AreaManager areas={data} />;
}
