type Props = {
  title: string;
  note?: React.ReactNode;
  children: React.ReactNode;
};

export default function ChartPanel({ title, note, children }: Props) {
  return (
    <section className="min-w-0 rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <div className="mb-4.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="text-xl">{title}</h2>
        {note && <span className="text-[15px] text-muted">{note}</span>}
      </div>
      {children}
    </section>
  );
}
