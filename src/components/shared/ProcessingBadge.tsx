type Props = {
  processed: boolean;
};

export default function ProcessingBadge({ processed }: Props) {
  return (
    <span
      className={`inline-block rounded-lg px-2.5 py-0.5 text-[13px] font-bold whitespace-nowrap ${
        processed ? "bg-mint" : "bg-ice"
      }`}
    >
      {processed ? "Processed" : "Pending"}
    </span>
  );
}
