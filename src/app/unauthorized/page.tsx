import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import StatusPage from "@/components/shared/StatusPage";
import { getDashboardLink } from "@/lib/dashboard";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Login required",
};

export default async function UnauthorizedPage() {
  const user = await getUser();
  if (user) redirect(getDashboardLink(user.role));

  return (
    <StatusPage
      code="401"
      title="Please log in first"
      text="You’re not logged in, or your last login has ended."
    >
      <Link href="/login" className="btn btn-primary h-14 px-6 text-base">
        Login
      </Link>
      <Link
        href="/register"
        className="flex h-14 items-center rounded-xl border border-edge bg-white px-6 font-bold hover:bg-soft"
      >
        Create an account
      </Link>
    </StatusPage>
  );
}
