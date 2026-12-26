import { SquarePen, Trash2 } from "lucide-react";

type Props = {
  name: string;
  onEdit: () => void;
  onRemove: () => void;
};

const buttonClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-white hover:bg-soft";

export default function RowActions({ name, onEdit, onRemove }: Props) {
  return (
    <>
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${name}`}
        className={buttonClass}
      >
        <SquarePen size={18} />
      </button>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${name}`}
        className={buttonClass}
      >
        <Trash2 size={18} />
      </button>
    </>
  );
}
