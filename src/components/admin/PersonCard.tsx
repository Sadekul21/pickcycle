import UserAvatar from "@/components/shared/UserAvatar";

type Props = {
  name: string;
  image: string | null;
  details: { label: string; value: React.ReactNode }[];
  children?: React.ReactNode;
};

export default function PersonCard({ name, image, details, children }: Props) {
  return (
    <section className="rounded-2xl border border-line bg-white p-4.5 md:p-6">
      <UserAvatar name={name} image={image} size={84} />
      <dl className="mt-5 grid gap-4 text-[15px]">
        {details.map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-0.5 font-bold break-words">{value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </section>
  );
}
