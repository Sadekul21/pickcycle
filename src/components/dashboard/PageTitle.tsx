type Props = {
  children: React.ReactNode;
};

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="mb-5 flex min-h-11 items-center text-[32px] md:mb-6 md:pr-72">
      {children}
    </h1>
  );
}
