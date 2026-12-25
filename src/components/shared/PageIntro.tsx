type Props = {
  title: string;
  text: string;
  children?: React.ReactNode;
};

export default function PageIntro({ title, text, children }: Props) {
  return (
    <section className="bg-forest text-soft">
      <div className="container-page grid items-end gap-x-16 gap-y-7 py-14 md:py-19 lg:grid-cols-[1.5fr_1fr]">
        <h1 className="text-[clamp(38px,5vw,70px)] leading-[1.03]">{title}</h1>
        <div>
          <p className="text-lg text-haze">{text}</p>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}
