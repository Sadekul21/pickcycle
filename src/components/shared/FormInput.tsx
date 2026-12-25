"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type Props = React.ComponentProps<"input"> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
};

export default function FormInput({
  label,
  name,
  type = "text",
  error,
  hint,
  ...props
}: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[15px] font-bold">
        {label}
      </label>

      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && showPassword ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`h-12 w-full rounded-xl border bg-white px-4 text-base placeholder:text-muted disabled:bg-line/50 ${
            error ? "border-rust" : "border-edge"
          } ${isPassword ? "pr-12" : ""}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-0.5 right-0.5 flex size-11 cursor-pointer items-center justify-center rounded-xl"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-semibold text-rust">
          {error}
        </p>
      )}
      {hint && <p className="mt-1.5 text-sm text-muted">{hint}</p>}
    </div>
  );
}
