import type { Metadata } from "next";
import CenterManager from "@/components/admin/CenterManager";
import LoadError from "@/components/dashboard/LoadError";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { AdminCategory } from "@/types/category";
import type { AdminCenter } from "@/types/center";

export const metadata: Metadata = {
  title: "Recycling Centers",
};

export default async function AdminCentersPage() {
  await requireRole("admin");
  const [{ data: centers }, { data: categories }] = await Promise.all([
    getFromApi<AdminCenter[]>("/admin/centers"),
    getFromApi<AdminCategory[]>("/admin/categories"),
  ]);

  if (!centers || !categories) return <LoadError title="Recycling centers" />;
  return <CenterManager centers={centers} categories={categories} />;
}
