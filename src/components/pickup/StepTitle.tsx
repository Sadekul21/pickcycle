type Props = {
  title: string;
  text: string;
};

export default function StepTitle({ title, text }: Props) {
  return (
    <div className="mb-6">
      <h2 className="text-[26px]">{title}</h2>
      <p className="mt-1.5 text-muted">{text}</p>
    </div>
  );
}
