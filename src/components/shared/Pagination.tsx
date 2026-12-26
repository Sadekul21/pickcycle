type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

const buttonClass =
  "h-11 min-w-11 cursor-pointer rounded-xl border px-3 text-[15px] font-bold";

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages < 2) return null;

  const start = Math.max(1, Math.min(page - 1, totalPages - 2));
  const pages = [start, start + 1, start + 2].filter((n) => n <= totalPages);

  return (
    <nav aria-label="Pages" className="flex gap-1.5">
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          onClick={() => onChange(number)}
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          className={`${buttonClass} ${
            number === page
              ? "border-forest bg-forest text-soft"
              : "border-line bg-white hover:bg-soft"
          }`}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={`${buttonClass} border-line bg-white hover:bg-soft disabled:cursor-not-allowed disabled:text-muted`}
      >
        Next
      </button>
    </nav>
  );
}
