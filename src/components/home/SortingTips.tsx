const tips = [
  {
    title: "Rinse containers",
    text: "A quick rinse is enough. They don’t need to be spotless.",
  },
  {
    title: "Flatten cardboard",
    text: "Flat boxes take less space, so one trip carries more.",
  },
  {
    title: "Keep paper dry",
    text: "Wet or greasy paper usually can’t be recycled.",
  },
  {
    title: "Bag food scraps separately",
    text: "Food can spoil clean paper and plastic in the same bag.",
  },
];

export default function SortingTips() {
  return (
    <section className="bg-ice">
      <div className="container-page grid gap-9 py-18 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-18">
        <div>
          <h2 className="text-[clamp(31px,3.7vw,52px)]">
            Two minutes of sorting goes a long way
          </h2>
          <p className="mt-4 max-w-[420px] text-lg">
            Food and liquid can spoil a whole bag of good material. These habits
            help you avoid that.
          </p>
        </div>

        <dl className="border-t-2 border-forest">
          {tips.map((tip) => (
            <div
              key={tip.title}
              className="grid gap-x-7 gap-y-1 border-b border-forest/25 py-5 sm:grid-cols-[1fr_1.4fr]"
            >
              <dt className="text-[19px] font-extrabold tracking-tight">
                {tip.title}
              </dt>
              <dd>{tip.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
