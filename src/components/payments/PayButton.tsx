"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";

type Props = {
  requestId: string;
  children: React.ReactNode;
  className?: string;
};

export default function PayButton({
  requestId,
  children,
  className = "",
}: Props) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) setLoading(false);
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const handlePay = async () => {
    setLoading(true);
    try {
      const { url } = await apiFetch<{ url: string }>("/payments/checkout", {
        method: "POST",
        body: JSON.stringify({ requestId }),
      });
      window.location.assign(url);
    } catch (error) {
      toast.error((error as Error).message);
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handlePay}
      disabled={loading}
      className={`btn btn-primary h-14 px-6 text-base ${className}`}
    >
      {loading && <span className="loading loading-spinner loading-sm" />}
      {loading ? "Opening Stripe" : children}
    </button>
  );
}
