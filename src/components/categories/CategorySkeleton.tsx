export default function CategorySkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:gap-x-7 md:gap-y-13"
    >
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="animate-pulse motion-reduce:animate-none">
          <div className="aspect-4/3 rounded-2xl bg-line" />
          <div className="mt-4 h-6 w-1/2 rounded-md bg-line" />
          <div className="mt-3 h-4 w-11/12 rounded-md bg-line" />
        </div>
      ))}
    </div>
  );
}
