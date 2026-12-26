type Props = {
  label: string;
  value: string | number;
  unit?: string;
  style?: string;
};

export default function StatCard({
  label,
  value,
  unit,
  style = "border-line bg-white",
}: Props) {
  return (
    <div className={`min-w-0 rounded-2xl border px-4 py-3.5 md:px-5 ${style}`}>
      <p className="text-sm">{label}</p>
      <p className="mt-0.5 text-[22px] leading-tight font-extrabold tracking-tight sm:text-[26px] sm:whitespace-nowrap">
        {value}
        {unit && <span className="ml-1 text-sm font-bold">{unit}</span>}
      </p>
    </div>
  );
}
