const exampleItems = [
  { label: "Plastic, 14 kg × RM 0.80", amount: "RM 11.20" },
  { label: "Paper, 18.5 kg × RM 0.50", amount: "RM 9.25" },
  { label: "Glass, 9 kg × RM 0.60", amount: "RM 5.40" },
];

export default function WhyChooseUs() {
  return (
    <section className="container-page pt-18 md:pt-30">
      <h2 className="mb-10 text-[clamp(31px,3.7vw,52px)]">
        Why people choose PickCycle
      </h2>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <article className="flex flex-col justify-between gap-8 rounded-3xl bg-forest px-6 py-8 text-soft md:p-10">
          <div>
            <h3 className="mb-2.5 text-[33px]">You pay for what we weigh</h3>
            <p className="max-w-[480px] text-haze">
              Your quote starts as an estimate. The final fee uses the weight
              our operator records, at the price saved when you booked.
            </p>
          </div>

          <div className="rounded-2xl bg-soft px-5 py-5 text-forest tabular-nums">
            <p className="mb-2.5 text-sm font-bold text-muted">Example</p>
            {exampleItems.map((item) => (
              <div key={item.label} className="mb-2.5 flex justify-between gap-4">
                <span>{item.label}</span>
                <b className="whitespace-nowrap">{item.amount}</b>
              </div>
            ))}
            <div className="flex justify-between gap-4 border-t border-edge pt-3 text-xl font-extrabold">
              <span>Final fee</span>
              <span className="whitespace-nowrap">RM 25.85</span>
            </div>
          </div>
        </article>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-1">
          <article className="rounded-3xl bg-mint px-6 py-8 md:p-7">
            <h3 className="mb-2 text-[25px]">Always know where it stands</h3>
            <p>
              Every request has clear stages, and you get a notification each
              time it moves.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[13px] font-bold">
              <span className="rounded-lg bg-ice px-2.5 py-1">Approved</span>
              <span className="rounded-lg bg-aqua px-2.5 py-1">Scheduled</span>
              <span className="rounded-lg bg-orange px-2.5 py-1">
                Awaiting payment
              </span>
              <span className="rounded-lg bg-forest px-2.5 py-1 text-soft">
                Completed
              </span>
            </div>
          </article>

          <article className="rounded-3xl border border-line bg-white px-6 py-8 md:p-7">
            <h3 className="mb-2 text-[25px]">See what was actually recycled</h3>
            <p className="text-muted">
              Every finished pickup ends with a sorting record for each
              material.
            </p>
            <div className="mt-6 flex h-5 gap-1">
              <span className="flex-3 rounded-md bg-forest" />
              <span className="flex-1 rounded-md bg-orange" />
            </div>
            <div className="mt-2.5 flex flex-wrap justify-between gap-x-4 text-sm font-semibold">
              <span>Example: 15 kg recyclable</span>
              <span>5 kg not recyclable</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
