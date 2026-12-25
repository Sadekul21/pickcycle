import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronLeft } from "lucide-react";
import MessageBox from "@/components/shared/MessageBox";
import RetryButton from "@/components/shared/RetryButton";
import { getCategories } from "@/lib/categories";
import { formatPrice } from "@/lib/format";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories?.find((item) => item.slug === slug);

  return { title: category?.name ?? "Waste Categories" };
}

export default async function CategoryDetailsPage({ params }: Props) {
  const { slug } = await params;
  const categories = await getCategories();

  if (!categories) {
    return (
      <main className="container-page py-18">
        <MessageBox
          title="This category didn’t load"
          text="Check your connection and try again."
        >
          <RetryButton />
        </MessageBox>
      </main>
    );
  }

  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const otherCategories = categories.filter((item) => item.slug !== slug);

  return (
    <main className="container-page pt-8 pb-18 md:pt-10 md:pb-24">
      <Link
        href="/waste-categories"
        className="mb-4 flex min-h-11 w-fit items-center gap-2 font-bold hover:underline"
      >
        <ChevronLeft size={18} /> All categories
      </Link>

      <div className="grid gap-x-16 gap-y-9 md:grid-cols-2">
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
          <Image
            src={category.image}
            alt={category.name}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <h1 className="text-[clamp(38px,5vw,70px)] leading-[1.03]">
            {category.name}
          </h1>
          <p className="mt-4 text-lg text-muted">{category.description}</p>
          <p className="mt-5 text-[33px] font-extrabold tracking-tight">
            {formatPrice(category.pricePerKg)}{" "}
            <span className="text-lg tracking-normal">per kg</span>
          </p>

          <h2 className="mt-8 mb-2.5 text-xl">What we accept</h2>
          <ul className="mb-8 border-t border-line">
            {category.examples.map((example) => (
              <li
                key={example}
                className="flex items-center gap-3 border-b border-line py-3"
              >
                <Check size={20} strokeWidth={2.5} className="shrink-0" />
                {example}
              </li>
            ))}
          </ul>

          <Link
            href="/dashboard/request-pickup"
            className="btn btn-primary h-14 px-6 text-base"
          >
            Request pickup
          </Link>
        </div>
      </div>

      {otherCategories.length > 0 && (
        <section className="mt-18 border-t border-line pt-9">
          <h2 className="mb-6 text-[26px]">Other materials we collect</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherCategories.map((item) => (
              <Link
                key={item._id}
                href={`/waste-categories/${item.slug}`}
                className="flex items-center gap-4 hover:underline"
              >
                <span className="relative h-21 w-28 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </span>
                <span>
                  <b className="block text-[19px] font-extrabold tracking-tight">
                    {item.name}
                  </b>
                  <span className="text-[15px] text-muted">
                    {formatPrice(item.pricePerKg)} per kg
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
