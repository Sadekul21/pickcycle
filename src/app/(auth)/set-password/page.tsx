import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import SetPasswordForm from "@/components/auth/SetPasswordForm";
import { getDashboardLink } from "@/lib/dashboard";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Choose your password",
};

export default async function SetPasswordPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  const dashboardLink = getDashboardLink(user.role);
  if (!user.mustChangePassword) redirect(dashboardLink);

  return (
    <AuthShell
      title="Choose your own password"
      text="You logged in with a temporary password. Replace it before you start."
      image="/images/categories/plastic.jpg"
    >
      <SetPasswordForm nextPage={dashboardLink} />
    </AuthShell>
  );
}
