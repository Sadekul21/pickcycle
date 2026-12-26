import type { Metadata } from "next";
import PaymentResult from "@/components/payments/PaymentResult";
import Logo from "@/components/shared/Logo";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "Payment",
};

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ cancelled?: string }>;
};

export default async function PaymentPage({ params, searchParams }: Props) {
  const user = await requireRole("customer");
  const { id } = await params;
  const { cancelled } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col bg-soft">
      <header className="bg-forest px-5 py-5 md:px-14">
        <Logo />
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <PaymentResult
          requestId={id}
          customerName={user.name.split(" ")[0]}
          cancelled={cancelled === "true"}
        />
      </main>
    </div>
  );
}
