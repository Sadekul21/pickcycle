import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      className="flex min-h-screen flex-col items-center justify-center gap-5 font-semibold text-muted opacity-100 transition-opacity delay-200 duration-300 starting:opacity-0"
    >
      <Image
        src="/logo-dark.svg"
        alt=""
        width={96}
        height={96}
        priority
        className="animate-pulse motion-reduce:animate-none"
      />
      Loading
    </div>
  );
}
