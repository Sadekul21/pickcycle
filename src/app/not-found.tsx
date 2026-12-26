import type { Metadata } from "next";
import Link from "next/link";
import StatusPage from "@/components/shared/StatusPage";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="This page has been cleared away"
      text="The link may be old or mistyped."
    >
      <Link href="/" className="btn btn-primary h-14 px-6 text-base">
        Go to home
      </Link>
      <Link
        href="/waste-categories"
        className="flex h-14 items-center rounded-xl border border-edge bg-white px-6 font-bold hover:bg-soft"
      >
        See what we collect
      </Link>
    </StatusPage>
  );
}
