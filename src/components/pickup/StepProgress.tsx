const steps = ["Materials", "Weight", "Pickup", "Review", "Done"];

type Props = {
  current: number;
};

export default function StepProgress({ current }: Props) {
  return (
    <ol aria-label="Progress" className="mb-6 flex gap-2">
      {steps.map((step, index) => {
        const number = index + 1;
        const reached = number <= current;

        return (
          <li
            key={step}
            aria-current={number === current ? "step" : undefined}
            className="flex-1"
          >
            <span
              className={`block h-2 rounded-full ${
                reached ? "bg-forest" : "bg-line"
              }`}
            />
            <span
              className={`mt-2 text-sm max-sm:sr-only sm:block ${
                number === current ? "font-extrabold" : "font-semibold"
              } ${reached ? "" : "text-muted"}`}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
