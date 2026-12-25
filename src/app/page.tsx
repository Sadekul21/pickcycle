import Image from "next/image";

export const dynamic = "force-dynamic";

const getServerStatus = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`, {
      cache: "no-store",
    });
    const data = await res.json();
    return { ok: res.ok, message: data.message as string };
  } catch {
    return { ok: false, message: "Server is not running" };
  }
};

export default async function Home() {
  const status = await getServerStatus();

  return (
    <main className="grid min-h-screen bg-forest text-soft lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-6 px-6 py-16 md:px-16">
        <div className="flex items-center gap-3 text-2xl font-extrabold tracking-tight">
          <Image src="/logo-light.svg" alt="" width={40} height={40} />
          PickCycle
        </div>
        <h1 className="text-5xl md:text-7xl">
          Your waste has a <span className="text-lime">better future.</span>
        </h1>
        <p
          className={`w-fit rounded-xl px-4 py-2 font-bold text-forest ${
            status.ok ? "bg-lime" : "bg-orange"
          }`}
        >
          {status.message}
        </p>
      </div>
      <div className="relative min-h-80 overflow-hidden rounded-tl-[96px]">
        <Image
          src="/images/sorting-line.jpg"
          alt="A worker watches material move along a recycling line"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </main>
  );
}
