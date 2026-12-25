import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { CalendarDays, FileText, Scale } from "lucide-react";
import CategorySkeleton from "@/components/categories/CategorySkeleton";
import ServiceList from "@/components/categories/ServiceList";
import PageIntro from "@/components/shared/PageIntro";

export const metadata: Metadata = {
  title: "Services",
};

const included = [
  {
    title: "A pickup time that suits you",
    text: "Choose a date and time slot. Your operator confirms it.",
    icon: CalendarDays,
  },
  {
    title: "Weighing at collection",
    text: "Each material is weighed separately, so the fee is easy to check.",
    icon: Scale,
  },
  {
    title: "A recycling record",
    text: "See the recyclable and non-recyclable weight once sorting is done.",
    icon: FileText,
  },
];

export default function ServicesPage() {
  return (
    <main>
      <PageIntro
        title="One pickup for everything you’ve sorted."
        text="Mix as many materials as you like in one request. You pay per kilogram, and each material has its own price."
      >
        <Link
          href="/dashboard/request-pickup"
          className="btn btn-primary h-14 px-6 text-base"
        >
          Request pickup
        </Link>
      </PageIntro>

      <section className="container-page py-18 md:py-26">
        <h2 className="mb-10 text-[clamp(31px,3.7vw,52px)]">
          Collection services
        </h2>
        <Suspense fallback={<CategorySkeleton />}>
          <ServiceList />
        </Suspense>
      </section>

      <section className="bg-mint">
        <div className="container-page py-18 md:py-22">
          <h2 className="mb-10 text-[clamp(31px,3.7vw,52px)]">
            Included with every pickup
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {included.map((item) => (
              <div key={item.title}>
                <item.icon size={36} strokeWidth={1.7} />
                <h3 className="mt-4 text-[21px]">{item.title}</h3>
                <p className="mt-1.5">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
