import Image from "next/image";
import Link from "next/link";

type Props = {
  dark?: boolean;
};

export default function Logo({ dark = false }: Props) {
  return (
    <Link
      href="/"
      className={`flex min-h-11 w-fit items-center gap-2.5 text-[22px] font-extrabold tracking-tight ${
        dark ? "text-forest" : "text-soft"
      }`}
    >
      <Image
        src={dark ? "/logo-dark.svg" : "/logo-light.svg"}
        alt=""
        width={36}
        height={36}
      />
      PickCycle
    </Link>
  );
}
