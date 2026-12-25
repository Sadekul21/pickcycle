import Image from "next/image";
import Link from "next/link";
import MessageBox from "@/components/shared/MessageBox";
import RetryButton from "@/components/shared/RetryButton";
import { getCategories } from "@/lib/categories";
import { formatPrice } from "@/lib/format";

export default async function ServiceList() {
  const categories = await getCategories();

  if (!categories) {
    return (
      <MessageBox
        title="The services didn’t load"
        text="Check your connection and try again."
      >
        <RetryButton />
      </MessageBox>
    );
  }

  if (categories.length === 0) {
    return (
      <MessageBox
        title="No services open right now"
        text="We’re updating what we collect. Please check again soon."
      />
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {categories.map((category) => (
        <article
          key={category._id}
          className="grid overflow-hidden rounded-3xl border border-line bg-white xl:grid-cols-[1fr_1.3fr]"
        >
          <div className="relative h-56 xl:h-auto xl:min-h-[250px]">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(min-width: 1280px) 270px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col p-6">
            <h3 className="text-[25px]">{category.name} collection</h3>
            <p className="mt-2 text-muted">{category.description}</p>
            <p className="mt-3 mb-5 font-bold">
              {formatPrice(category.pricePerKg)} per kg
            </p>
            <div className="mt-auto flex flex-wrap gap-2">
              <Link
                href="/dashboard/request-pickup"
                className="btn btn-primary h-12 px-5 text-[15px]"
              >
                Request pickup
              </Link>
              <Link
                href={`/waste-categories/${category.slug}`}
                aria-label={`${category.name} details`}
                className="flex h-12 items-center rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
              >
                Details
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
