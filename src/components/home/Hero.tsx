import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import AreaNames from "./AreaNames";

export default function Hero() {
  return (
    <section className="grid bg-forest text-soft md:grid-cols-2">
      <div className="flex flex-col justify-center px-5 pt-12 pb-11 md:px-8 md:py-16 lg:min-h-[690px] xl:pl-[max(32px,calc((100vw-1264px)/2+32px))]">
        <h1 className="text-[clamp(44px,6.2vw,88px)] leading-none tracking-[-0.045em]">
          Your waste has a <span className="text-lime">better future.</span>
        </h1>
        <p className="mt-7 max-w-[500px] text-lg text-haze md:text-[19px]">
          Schedule smarter waste collection, track every pickup, and turn
          everyday waste into a cleaner tomorrow.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard/request-pickup"
            className="btn btn-primary h-14 px-6 text-base"
          >
            Request waste pickup
          </Link>
          <Link
            href="/services"
            className="flex h-14 items-center rounded-xl border border-edge px-6 font-bold hover:bg-pine"
          >
            Explore services
          </Link>
        </div>

        <p className="mt-10 flex max-w-[500px] gap-3 border-t border-pine pt-5 text-[15px] text-haze">
          <MapPin size={20} className="mt-0.5 shrink-0 text-lime" />
          <Suspense fallback="Now collecting in...">
            <AreaNames />
          </Suspense>
        </p>
      </div>

      <div className="relative h-[380px] overflow-hidden rounded-tl-[64px] md:h-auto md:rounded-tl-none md:rounded-bl-[120px]">
        <Image
          src="/images/sorting-line.jpg"
          alt="A worker in a yellow helmet watches material move along a recycling line"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[20%_50%]"
        />
      </div>
    </section>
  );
}
