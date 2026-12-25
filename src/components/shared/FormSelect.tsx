type Props = React.ComponentProps<"select"> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
};

export default function FormSelect({
  label,
  name,
  error,
  hint,
  children,
  ...props
}: Props) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[15px] font-bold">
        {label}
      </label>
      <select
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`h-12 w-full cursor-pointer rounded-xl border bg-white px-3 text-base ${
          error ? "border-rust" : "border-edge"
        }`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-semibold text-rust">
          {error}
        </p>
      )}
      {hint && <p className="mt-1.5 text-sm text-muted">{hint}</p>}
    </div>
  );
}
