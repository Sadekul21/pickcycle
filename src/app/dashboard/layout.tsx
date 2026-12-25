import DashboardShell from "@/components/dashboard/DashboardShell";
import { requireRole } from "@/lib/session";

export default async function CustomerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await requireRole("customer");

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
