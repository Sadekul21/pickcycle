import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import StatusPage from "@/components/shared/StatusPage";
import { getDashboardLink } from "@/lib/dashboard";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Access denied",
};

export default async function AccessDeniedPage() {
  const user = await getUser();
  if (!user) redirect("/unauthorized");

  return (
    <StatusPage
      code="403"
      title="This area isn’t yours"
      text="Your account doesn’t have permission to open that page."
    >
      <Link
        href={getDashboardLink(user.role)}
        className="btn btn-primary h-14 px-6 text-base"
      >
        Go to my dashboard
      </Link>
      <Link
        href="/"
        className="flex h-14 items-center rounded-xl border border-edge bg-white px-6 font-bold hover:bg-soft"
      >
        Go to home
      </Link>
    </StatusPage>
  );
}
