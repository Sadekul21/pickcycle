type Props = {
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
};

export default function LegalPage({ title, intro, sections }: Props) {
  return (
    <main className="mx-auto max-w-[820px] px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-26">
      <h1 className="text-[clamp(31px,3.7vw,52px)]">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated 25 December 2026</p>
      <p className="mt-5 text-lg">{intro}</p>

      {sections.map((section) => (
        <section key={section.title} className="mt-8">
          <h2 className="text-xl">{section.title}</h2>
          <p className="mt-1.5 text-muted">{section.text}</p>
        </section>
      ))}
    </main>
  );
}
