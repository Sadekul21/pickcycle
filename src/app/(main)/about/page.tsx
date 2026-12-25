import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/shared/PageIntro";
import PickupBanner from "@/components/shared/PickupBanner";

export const metadata: Metadata = {
  title: "About Us",
};

const goals = [
  {
    title: "Less mixed waste",
    text: "Help people separate materials at home, so more of each pickup can be recycled.",
  },
  {
    title: "Honest records",
    text: "Show both sides of every result: what was recycled and what was not.",
  },
  {
    title: "Fuller trips",
    text: "Group pickups by area, so operators spend less time and fuel between stops.",
  },
];

const community = [
  {
    title: "Homes",
    text: "Book a pickup when you need one, without driving bags across town.",
  },
  {
    title: "Small businesses",
    text: "Cafes, shops and offices get a clear record of what they hand over and what it costs.",
  },
  {
    title: "Operators",
    text: "Collectors see their own schedule, the full address and any instructions before they set off.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        title="Recycling should be as easy as putting the bin out."
        text="PickCycle connects people who have sorted waste with operators who collect it and a team that makes sure it is processed."
      />

      <section className="container-page grid items-center gap-x-18 gap-y-10 py-18 md:grid-cols-2 md:py-27">
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
          <Image
            src="/images/paper-bales.jpg"
            alt="Bales of sorted paper stacked at a recycling yard"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-[clamp(31px,3.7vw,52px)]">
            Good intentions, no way to act on them
          </h2>
          <p className="mt-5 text-lg text-muted">
            Many homes already rinse their bottles and stack their boxes. Then
            the bags sit by the door, because the nearest drop-off is too far or
            closed.
          </p>
          <p className="mt-4 text-lg text-muted">
            We built PickCycle around that gap. You tell us what you have, we
            come and get it, and you see what happened next.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-5 md:grid-cols-2">
        <article className="rounded-3xl bg-forest px-6 py-8 text-soft md:p-10">
          <h2 className="text-lg text-lime">Our mission</h2>
          <p className="mt-4 text-[clamp(23px,2.3vw,31px)] leading-snug font-bold tracking-tight">
            Make sorted waste collection simple, fairly priced and easy to
            follow.
          </p>
        </article>
        <article className="rounded-3xl bg-mint px-6 py-8 md:p-10">
          <h2 className="text-lg">Our vision</h2>
          <p className="mt-4 text-[clamp(23px,2.3vw,31px)] leading-snug font-bold tracking-tight">
            Neighbourhoods where useful material goes back into use instead of
            into the ground.
          </p>
        </article>
      </section>

      <section className="container-page grid gap-x-18 gap-y-9 py-18 md:py-27 lg:grid-cols-[1fr_1.5fr]">
        <h2 className="text-[clamp(31px,3.7vw,52px)]">
          What we are working towards
        </h2>
        <dl className="border-t-2 border-forest">
          {goals.map((goal) => (
            <div
              key={goal.title}
              className="grid gap-x-7 gap-y-1 border-b border-line py-5 sm:grid-cols-[1fr_1.5fr]"
            >
              <dt className="text-[19px] font-extrabold tracking-tight">
                {goal.title}
              </dt>
              <dd>{goal.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid bg-ice md:grid-cols-2">
        <div className="relative h-[360px] md:h-auto">
          <Image
            src="/images/collection-crew.jpg"
            alt="A smiling collector in an orange jacket beside a blue recycling bin"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[62%_50%]"
          />
        </div>
        <div className="px-5 py-14 md:py-22 md:pr-8 md:pl-10 lg:pl-14 xl:pr-[max(32px,calc((100vw-1264px)/2+32px))]">
          <h2 className="text-[clamp(31px,3.7vw,52px)]">
            How it helps the community
          </h2>
          {community.map((item) => (
            <div key={item.title} className="mt-6">
              <h3 className="text-[22px]">{item.title}</h3>
              <p className="mt-1">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <PickupBanner />
    </main>
  );
}
