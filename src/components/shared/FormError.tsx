import { TriangleAlert } from "lucide-react";

type Props = {
  children: React.ReactNode;
};

export default function FormError({ children }: Props) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl bg-peach px-4 py-3.5 text-[15px] font-semibold text-rust"
    >
      <TriangleAlert size={20} className="mt-0.5 shrink-0" />
      <p>{children}</p>
    </div>
  );
}
