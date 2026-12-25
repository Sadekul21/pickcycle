import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import CategoryGrid from "@/components/categories/CategoryGrid";
import CategorySkeleton from "@/components/categories/CategorySkeleton";
import PageIntro from "@/components/shared/PageIntro";

export const metadata: Metadata = {
  title: "Waste Categories",
};

export default function WasteCategoriesPage() {
  return (
    <main>
      <PageIntro
        title="Everything we collect."
        text="Check what we accept and what it costs before you book. Prices are per kilogram."
      >
        <Link
          href="/dashboard/request-pickup"
          className="btn btn-primary h-14 px-6 text-base"
        >
          Request pickup
        </Link>
      </PageIntro>

      <section className="container-page py-18 md:py-24">
        <h2 className="sr-only">Waste categories</h2>
        <Suspense fallback={<CategorySkeleton />}>
          <CategoryGrid />
        </Suspense>
      </section>
    </main>
  );
}
