"use client";

import Link from "next/link";
import StatusPage from "@/components/shared/StatusPage";

type Props = {
  retry: () => void;
};

export default function ErrorPage({ retry }: Props) {
  return (
    <StatusPage
      code="500"
      title="Something went wrong on our side"
      text="Please try again. If it keeps happening, come back in a few minutes."
    >
      <button
        type="button"
        onClick={() => retry()}
        className="btn btn-primary h-14 px-6 text-base"
      >
        Try again
      </button>
      <Link
        href="/"
        className="flex h-14 items-center rounded-xl border border-edge bg-white px-6 font-bold hover:bg-soft"
      >
        Go to home
      </Link>
    </StatusPage>
  );
}
