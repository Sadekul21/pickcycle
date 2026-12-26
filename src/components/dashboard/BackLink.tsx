import Link from "next/link";
import { ChevronLeft } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
};

export default function BackLink({ href, children }: Props) {
  return (
    <Link
      href={href}
      className="flex h-12 items-center gap-2 rounded-xl border border-edge bg-white px-4.5 text-[15px] font-bold hover:bg-soft"
    >
      <ChevronLeft size={18} /> {children}
    </Link>
  );
}
