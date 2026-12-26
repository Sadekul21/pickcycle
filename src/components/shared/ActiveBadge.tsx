type Props = {
  active: boolean;
};

export default function ActiveBadge({ active }: Props) {
  return (
    <span
      className={`inline-block rounded-lg px-2.5 py-0.5 text-[13px] font-bold ${
        active ? "bg-mint text-forest" : "bg-line text-muted"
      }`}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );
}
