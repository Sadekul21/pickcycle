export default function WasteFacts() {
  return (
    <section className="bg-forest text-soft">
      <div className="container-page grid items-end gap-12 py-18 md:grid-cols-2 md:gap-20 md:py-26">
        <div>
          <h2 className="text-[clamp(31px,3.7vw,52px)]">
            The world is making more waste, faster
          </h2>
          <p className="mt-4 max-w-[460px] text-lg text-haze">
            Sorting at home is one of the simplest ways to keep useful material
            out of landfill.
          </p>
          <p className="mt-5 text-sm text-haze">
            Municipal solid waste. Source: UNEP, Global Waste Management Outlook
            2024.
          </p>
        </div>

        <div className="flex h-[380px] items-end gap-5 text-forest">
          <div className="h-[55.3%] flex-1 rounded-2xl bg-mint p-5">
            <b className="block text-[clamp(38px,4.6vw,62px)] leading-none font-extrabold tracking-tighter">
              2.1bn
            </b>
            <span className="mt-1 block font-semibold">tonnes in 2023</span>
          </div>
          <div className="h-full flex-1 rounded-2xl bg-lime p-5">
            <b className="block text-[clamp(38px,4.6vw,62px)] leading-none font-extrabold tracking-tighter">
              3.8bn
            </b>
            <span className="mt-1 block font-semibold">
              tonnes predicted by 2050
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
