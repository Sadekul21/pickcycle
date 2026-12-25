type Props = React.ComponentProps<"textarea"> & {
  label: string;
  name: string;
  error?: string;
};

export default function FormTextarea({ label, name, error, ...props }: Props) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[15px] font-bold">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={3}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`block w-full rounded-xl border bg-white px-4 py-3 text-base placeholder:text-muted ${
          error ? "border-rust" : "border-edge"
        }`}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-semibold text-rust">
          {error}
        </p>
      )}
    </div>
  );
}
