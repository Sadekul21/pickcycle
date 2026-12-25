"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

export default function RetryButton() {
  const router = useRouter();
  const [loading, startTransition] = useTransition();

  const handleRetry = () => {
    startTransition(() => router.refresh());
  };

  return (
    <button
      type="button"
      onClick={handleRetry}
      disabled={loading}
      className="btn btn-primary h-12 px-6 text-[15px]"
    >
      {loading ? "Loading..." : "Try again"}
    </button>
  );
}
