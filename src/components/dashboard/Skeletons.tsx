const boxClass = "rounded-2xl bg-line";
const panelClass = "rounded-2xl border border-line bg-white p-4.5 md:p-6";

export function OverviewSkeleton() {
  return (
    <>
      <div className="mb-3.5 grid grid-cols-2 gap-3 md:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className={`h-22 ${boxClass}`} />
        ))}
      </div>
      <div className="grid gap-3.5 xl:grid-cols-[1.3fr_1fr]">
        <div className={`h-72 ${boxClass}`} />
        <div className={`h-72 ${boxClass}`} />
      </div>
      <div className={`mt-3.5 h-56 ${boxClass}`} />
    </>
  );
}

export function TableSkeleton() {
  return (
    <div className={panelClass}>
      <div className="mb-5 grid gap-3.5 sm:grid-cols-[2fr_1fr_1fr]">
        <div className="h-12 rounded-xl bg-line" />
        <div className="h-12 rounded-xl bg-line max-sm:hidden" />
        <div className="h-12 rounded-xl bg-line max-sm:hidden" />
      </div>
      {[1, 2, 3, 4, 5, 6, 7].map((row) => (
        <div
          key={row}
          className="grid grid-cols-[1fr_2fr_1fr] gap-6 border-t border-line py-5 md:grid-cols-[1fr_2fr_1fr_1fr_1fr]"
        >
          <div className="h-4 rounded-md bg-line" />
          <div className="h-4 rounded-md bg-line" />
          <div className="h-4 rounded-md bg-line" />
          <div className="h-4 rounded-md bg-line max-md:hidden" />
          <div className="h-4 rounded-md bg-line max-md:hidden" />
        </div>
      ))}
    </div>
  );
}

export function DetailsSkeleton() {
  return (
    <div className="grid items-start gap-4 xl:grid-cols-[2fr_1fr]">
      <div className={panelClass}>
        <div className="mb-6 h-6 w-2/5 rounded-md bg-line" />
        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item}>
              <div className="mb-2.5 h-4 w-1/3 rounded-md bg-line" />
              <div className="h-11 rounded-xl bg-line" />
            </div>
          ))}
        </div>
      </div>
      <div className={panelClass}>
        <div className="mb-6 h-6 w-1/2 rounded-md bg-line" />
        {[1, 2, 3].map((item) => (
          <div key={item} className="mb-5 h-10 rounded-xl bg-line" />
        ))}
      </div>
    </div>
  );
}
