import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { Category } from "@/types/category";

type Props = {
  category: Category;
  showExamples?: boolean;
};

export default function CategoryCard({ category, showExamples }: Props) {
  const detailsLink = `/waste-categories/${category.slug}`;

  return (
    <article className="flex flex-col">
      <Link
        href={detailsLink}
        className="group relative aspect-4/3 overflow-hidden rounded-2xl"
      >
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(min-width: 1264px) 600px, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="mt-4 flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline">
        <h3 className="text-xl md:text-[25px]">{category.name}</h3>
        <p className="text-[15px] font-bold whitespace-nowrap">
          {formatPrice(category.pricePerKg)} per kg
        </p>
      </div>

      <p className="mt-2 text-sm text-muted md:text-base">
        {category.description}
      </p>

      {showExamples && category.examples.length > 0 && (
        <p className="mt-2.5 text-sm md:text-[15px]">
          <b>We accept:</b> {category.examples.join(", ")}
        </p>
      )}

      <Link
        href={detailsLink}
        aria-label={`Learn more about ${category.name}`}
        className="mt-auto flex min-h-11 w-fit items-center gap-2 pt-1.5 font-bold hover:underline"
      >
        Learn more <ChevronRight size={18} />
      </Link>
    </article>
  );
}
