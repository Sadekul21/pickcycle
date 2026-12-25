import Link from "next/link";
import CategoryCard from "@/components/shared/CategoryCard";
import { getCategories } from "@/lib/categories";

export default async function CategorySection() {
  const categories = await getCategories();

  return (
    <section className="container-page pt-18 md:pt-27">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
        <h2 className="max-w-[600px] text-[clamp(31px,3.7vw,52px)]">
          What can we take off your hands?
        </h2>
        <Link
          href="/waste-categories"
          className="flex min-h-11 items-center font-bold underline underline-offset-4"
        >
          See all categories
        </Link>
      </div>

      {!categories && (
        <p className="rounded-2xl bg-peach px-5 py-4 font-semibold text-rust">
          We couldn’t load the categories. Please refresh the page.
        </p>
      )}

      {categories?.length === 0 && (
        <p className="rounded-2xl border border-line bg-white px-5 py-4">
          No categories are open for collection right now.
        </p>
      )}

      <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:gap-x-7 md:gap-y-13">
        {categories?.map((category) => (
          <CategoryCard key={category._id} category={category} />
        ))}
      </div>
    </section>
  );
}
