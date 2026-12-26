type Props = {
  label: string;
  loading: boolean;
  disabled?: boolean;
  onCancel: () => void;
};

export default function FormButtons({
  label,
  loading,
  disabled,
  onCancel,
}: Props) {
  return (
    <div className="mt-1 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={onCancel}
        className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={loading || disabled}
        className="btn btn-primary h-12 px-5 text-[15px]"
      >
        {loading ? "Saving..." : label}
      </button>
    </div>
  );
}
