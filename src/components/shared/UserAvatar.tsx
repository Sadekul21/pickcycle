import Image from "next/image";

type Props = {
  name: string;
  image?: string | null;
  size?: number;
};

export default function UserAvatar({ name, image, size = 40 }: Props) {
  if (image) {
    return (
      <Image
        src={image}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-xl object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-xl bg-mint text-sm font-extrabold text-forest"
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}
