"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Clock, X } from "lucide-react";
import { PaymentBadge } from "@/components/shared/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatDate, formatPrice, formatTime } from "@/lib/format";
import type { Payment } from "@/types/payment";
import PayButton from "./PayButton";

type Props = {
  requestId: string;
  customerName: string;
  cancelled: boolean;
};

const maxChecks = 5;
const linkClass =
  "flex h-14 items-center justify-center rounded-xl border border-edge px-6 font-bold hover:bg-soft";

const getMessage = (payment: Payment, name: string) => {
  switch (payment.status) {
    case "PAID":
      return {
        icon: <Check size={40} strokeWidth={2.4} />,
        style: "bg-lime",
        title: "Payment received",
        text: `Thank you, ${name}. We’ll sort your materials and let you know when the results are ready.`,
      };
    case "FAILED":
      return {
        icon: <X size={38} strokeWidth={2.4} />,
        style: "bg-peach text-rust",
        title: "Payment didn’t go through",
        text: `${payment.failureReason} Nothing was charged, and you can try again or use another card.`,
      };
    case "UNPAID":
      return {
        icon: <ArrowLeft size={36} strokeWidth={2.2} />,
        style: "bg-line",
        title: "You left the checkout",
        text: "Nothing was charged. Your request is still waiting for payment.",
      };
    default:
      return {
        icon: <Clock size={36} strokeWidth={2.2} />,
        style: "bg-ice",
        title: "Not confirmed yet",
        text: "Stripe hasn’t confirmed this payment. If you didn’t finish it, you can go back to the checkout.",
      };
  }
};

const getDetails = (payment: Payment) => {
  const details = [
    { label: "Request", value: payment.requestNumber },
    { label: "Final fee", value: formatPrice(payment.amount) },
  ];
  if (payment.paidAt) {
    details.push(
      { label: "Transaction ID", value: payment.transactionId },
      { label: "Method", value: payment.method },
      {
        label: "Date",
        value: `${formatDate(payment.paidAt)}, ${formatTime(payment.paidAt)}`,
      }
    );
  }
  return details;
};

export default function PaymentResult({
  requestId,
  customerName,
  cancelled,
}: Props) {
  const [payment, setPayment] = useState<Payment | null>(null);
  const [checking, setChecking] = useState(true);
  const [round, setRound] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    let checks = 0;

    const checkStatus = async () => {
      try {
        const result = await apiFetch<Payment>("/payments/check", {
          method: "POST",
          body: JSON.stringify({ requestId, cancelled }),
        });
        if (stopped) return;

        setPayment(result);
        checks += 1;
        if (result.status === "PENDING" && checks < maxChecks) {
          timer = setTimeout(checkStatus, 2000);
          return;
        }
      } catch (error) {
        if (stopped) return;
        setError((error as Error).message);
      }
      setChecking(false);
    };

    checkStatus();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [requestId, cancelled, round]);

  const checkAgain = () => {
    setError("");
    setChecking(true);
    setRound(round + 1);
  };

  const requestLink = `/dashboard/requests/${requestId}`;
  let message = {
    icon: <span className="loading loading-spinner loading-lg" />,
    style: "bg-ice",
    title: "Confirming your payment",
    text: "This usually takes a few seconds. Please keep this page open.",
  };
  if (!checking && payment) message = getMessage(payment, customerName);
  if (error) {
    message = {
      icon: <X size={38} strokeWidth={2.4} />,
      style: "bg-peach text-rust",
      title: "We couldn’t check your payment",
      text: error,
    };
  }

  const canPay = !error && payment?.status !== "PAID";

  return (
    <section
      aria-live="polite"
      className="w-full max-w-[560px] rounded-3xl border border-line bg-white p-6 md:p-10"
    >
      <span
        className={`flex size-19 items-center justify-center rounded-full ${message.style}`}
      >
        {message.icon}
      </span>
      <h1 className="mt-6 text-[32px] leading-tight md:text-4xl">
        {message.title}
      </h1>
      <p className="mt-2 text-muted">{message.text}</p>

      {payment && !error && (
        <dl className="mt-6 border-t border-line">
          {getDetails(payment).map(({ label, value }) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-line py-3"
            >
              <dt className="shrink-0 text-muted">{label}</dt>
              <dd className="min-w-0 text-right font-bold wrap-anywhere">
                {value}
              </dd>
            </div>
          ))}
          <div className="flex justify-between gap-4 border-b border-line py-3">
            <dt className="text-muted">Payment status</dt>
            <dd>
              <PaymentBadge status={payment.status} />
            </dd>
          </div>
        </dl>
      )}

      {!checking && (
        <div className="mt-6.5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {payment?.status === "PAID" && !error && (
            <>
              <Link
                href={requestLink}
                className="btn btn-primary h-14 px-6 text-base"
              >
                View request
              </Link>
              <Link href="/dashboard/payments" className={linkClass}>
                Payment history
              </Link>
            </>
          )}
          {canPay && (
            <PayButton requestId={requestId}>
              {payment?.status === "FAILED"
                ? "Try again"
                : payment?.status === "PENDING"
                  ? "Back to checkout"
                  : "Pay now"}
            </PayButton>
          )}
          {(error || payment?.status === "PENDING") && (
            <button
              type="button"
              onClick={checkAgain}
              className={`${linkClass} cursor-pointer`}
            >
              Check again
            </button>
          )}
          {(error || canPay) && (
            <Link href={requestLink} className={linkClass}>
              Back to request
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
