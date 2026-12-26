"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";

type Props = {
  nextPage: string;
};

type Errors = {
  password?: string;
  confirmPassword?: string;
  form?: string;
};

export default function SetPasswordForm({ nextPage }: Props) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const password = String(formData.get("password"));
    const confirmPassword = String(formData.get("confirmPassword"));

    const newErrors: Errors = {};
    if (password.length < 8) newErrors.password = "Use at least 8 characters.";
    if (password !== confirmPassword) {
      newErrors.confirmPassword = "The passwords do not match.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    const res = await fetch("/api/set-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);

    if (!res?.ok) {
      const data = await res?.json().catch(() => null);
      setErrors({
        form: data?.message || "We couldn’t save your password. Please try again.",
      });
      setLoading(false);
      return;
    }

    toast.success("Password saved");
    router.push(nextPage);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
      {errors.form && <FormError>{errors.form}</FormError>}
      <FormInput
        label="New password"
        name="password"
        type="password"
        placeholder="At least 8 characters"
        autoComplete="new-password"
        error={errors.password}
      />
      <FormInput
        label="Confirm new password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword}
      />
      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary h-14 w-full text-base"
      >
        {loading ? "Saving..." : "Save and continue"}
      </button>
    </form>
  );
}
