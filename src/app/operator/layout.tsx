import DashboardShell from "@/components/dashboard/DashboardShell";
import { requireRole } from "@/lib/session";

export default async function OperatorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await requireRole("operator");

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
