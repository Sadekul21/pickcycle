import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import { getDashboardLink } from "@/lib/dashboard";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Welcome",
};

export default async function WelcomePage() {
  const user = await getUser();
  if (!user) redirect("/login");

  return (
    <AuthShell
      title="Your account is ready"
      text={`Welcome, ${user.name}. You can book your first pickup now.`}
      image="/images/categories/plastic.jpg"
    >
      <div className="grid gap-3">
        <Link
          href={getDashboardLink(user.role)}
          className="btn btn-primary h-14 text-base"
        >
          Go to dashboard
        </Link>
        <Link
          href="/dashboard/request-pickup"
          className="flex h-14 items-center justify-center rounded-xl border border-edge bg-white font-bold hover:bg-soft"
        >
          Request pickup
        </Link>
      </div>
    </AuthShell>
  );
}
