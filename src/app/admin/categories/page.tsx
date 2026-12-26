import type { Metadata } from "next";
import CategoryManager from "@/components/admin/CategoryManager";
import LoadError from "@/components/dashboard/LoadError";
import { getFromApi } from "@/lib/serverApi";
import { requireRole } from "@/lib/session";
import type { AdminCategory } from "@/types/category";

export const metadata: Metadata = {
  title: "Manage Categories",
};

export default async function AdminCategoriesPage() {
  await requireRole("admin");
  const { data } = await getFromApi<AdminCategory[]>("/admin/categories");

  if (!data) return <LoadError title="Waste categories" />;
  return <CategoryManager categories={data} />;
}
