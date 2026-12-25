import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/shared/Logo";
import { getDashboardLink } from "@/lib/dashboard";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Access denied",
};

export default async function AccessDeniedPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  return (
    <div className="container-page flex min-h-screen flex-col py-7">
      <Logo dark />
      <main className="my-auto py-10">
        <p
          aria-hidden="true"
          className="text-[clamp(96px,15vw,210px)] leading-[0.95] font-extrabold tracking-[-0.06em] text-line"
        >
          403
        </p>
        <h1 className="mt-4 text-[clamp(31px,3.7vw,52px)]">
          This area isn’t yours
        </h1>
        <p className="mt-3 mb-7 max-w-[460px] text-lg text-muted">
          Your account doesn’t have permission to open that page.
        </p>
        <div className="flex flex-wrap gap-3">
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
        </div>
      </main>
    </div>
  );
}
