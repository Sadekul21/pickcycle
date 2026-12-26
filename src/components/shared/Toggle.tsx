type Props = {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export default function Toggle({ label, hint, checked, onChange }: Props) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center gap-3.5">
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="toggle toggle-lg shrink-0 border-edge bg-edge text-white checked:border-forest checked:bg-forest checked:text-lime"
      />
      <span>
        <b className="block text-[15px]">{label}</b>
        <span className="text-sm text-muted">{hint}</span>
      </span>
    </label>
  );
}
