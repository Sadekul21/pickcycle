type Props = {
  children: React.ReactNode;
  actions?: React.ReactNode;
};

export default function PageTitle({ children, actions }: Props) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 md:mb-6 md:pr-80">
      <h1 className="flex min-h-11 items-center text-[32px]">{children}</h1>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}
