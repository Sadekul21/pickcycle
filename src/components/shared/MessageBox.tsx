type Props = {
  title: string;
  text: string;
  children?: React.ReactNode;
};

export default function MessageBox({ title, text, children }: Props) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-line bg-white px-6 py-14 text-center">
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-2 max-w-[420px] text-muted">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
