import Image from "next/image";
import Link from "next/link";

export default function PickupBanner() {
  return (
    <section className="grid bg-lime md:grid-cols-2">
      <div className="flex flex-col items-start justify-center gap-8 px-5 py-18 md:px-8 md:py-21 xl:pl-[max(32px,calc((100vw-1264px)/2+32px))]">
        <h2 className="text-[clamp(38px,5vw,70px)] leading-[1.03]">
          Bags by the door? Let’s move them.
        </h2>
        <Link
          href="/dashboard/request-pickup"
          className="btn btn-neutral h-14 px-6 text-base"
        >
          Request waste pickup
        </Link>
      </div>

      <div className="relative h-[300px] md:h-auto md:min-h-[470px]">
        <Image
          src="/images/collector-with-bin.jpg"
          alt="A collector in an orange uniform wheels a white bin across a street"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[60%_45%]"
        />
      </div>
    </section>
  );
}
