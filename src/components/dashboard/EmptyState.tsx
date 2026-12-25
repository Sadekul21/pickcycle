import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  text: string;
  children?: React.ReactNode;
};

export default function EmptyState({ icon: Icon, title, text, children }: Props) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-line bg-white px-6 py-16 text-center md:py-20">
      <span className="flex size-18 items-center justify-center rounded-full bg-mint">
        <Icon size={30} />
      </span>
      <h2 className="mt-5 text-2xl">{title}</h2>
      <p className="mt-2 max-w-[380px] text-muted">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
