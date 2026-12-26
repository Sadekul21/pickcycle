export default function Loading() {
  return (
    <main className="container-page pt-8 pb-18 md:pt-10 md:pb-24">
      <div
        role="status"
        aria-label="Loading"
        className="mt-15 grid animate-pulse gap-x-16 gap-y-9 motion-reduce:animate-none md:grid-cols-2"
      >
        <div className="aspect-4/3 rounded-3xl bg-line" />
        <div>
          <div className="h-14 w-2/3 rounded-xl bg-line" />
          <div className="mt-6 h-5 w-full rounded-md bg-line" />
          <div className="mt-3 h-5 w-4/5 rounded-md bg-line" />
          <div className="mt-7 h-9 w-2/5 rounded-lg bg-line" />
          <div className="mt-10 h-40 rounded-2xl bg-line" />
        </div>
      </div>
    </main>
  );
}
