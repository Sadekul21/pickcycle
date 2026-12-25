"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import { authClient } from "@/lib/auth-client";
import { isValidEmail } from "@/lib/validation";

type Errors = {
  email?: string;
  password?: string;
};

export default function LoginForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email")).trim();
    const password = String(formData.get("password"));

    const newErrors: Errors = {};
    if (!isValidEmail(email)) newErrors.email = "Enter a valid email address.";
    if (!password) newErrors.password = "Enter your password.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    const { data, error } = await authClient.signIn.email({ email, password });

    if (error) {
      setLoading(false);
      if (error.status === 401) {
        setFormError("The email or password is not correct.");
      } else if (error.status === 429) {
        setFormError("Too many tries. Please wait a moment and try again.");
      } else {
        setFormError("We couldn’t log you in. Please try again.");
      }
      return;
    }

    toast.success(`Welcome back, ${data.user.name}`);
    router.push("/");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
      {formError && <FormError>{formError}</FormError>}

      <FormInput
        label="Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email}
      />
      <FormInput
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        error={errors.password}
      />

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary h-14 w-full text-base"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
