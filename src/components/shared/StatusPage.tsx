import Logo from "./Logo";

type Props = {
  code: string;
  title: string;
  text: string;
  children: React.ReactNode;
};

export default function StatusPage({ code, title, text, children }: Props) {
  return (
    <div className="container-page flex min-h-screen flex-col py-7">
      <Logo dark />
      <main className="my-auto py-10">
        <p
          aria-hidden="true"
          className="text-[clamp(96px,15vw,210px)] leading-[0.95] font-extrabold tracking-[-0.06em] text-line"
        >
          {code}
        </p>
        <h1 className="mt-4 text-[clamp(31px,3.7vw,52px)]">{title}</h1>
        <p className="mt-3 mb-7 max-w-[460px] text-lg text-muted">{text}</p>
        <div className="flex flex-wrap gap-3">{children}</div>
      </main>
    </div>
  );
}
