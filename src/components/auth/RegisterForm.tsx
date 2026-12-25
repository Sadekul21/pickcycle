"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import { authClient } from "@/lib/auth-client";
import { isValidEmail, isValidPhone } from "@/lib/validation";

type Errors = {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
};

export default function RegisterForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [emailTaken, setEmailTaken] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");
    setEmailTaken(false);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const phone = String(formData.get("phone")).trim();
    const password = String(formData.get("password"));
    const confirmPassword = String(formData.get("confirmPassword"));

    const newErrors: Errors = {};
    if (!name) newErrors.name = "Full name is required.";
    if (!isValidEmail(email)) newErrors.email = "Enter a valid email address.";
    if (!isValidPhone(phone)) newErrors.phone = "Enter a valid phone number.";
    if (password.length < 8) newErrors.password = "Use at least 8 characters.";
    if (!confirmPassword) {
      newErrors.confirmPassword = "Enter your password again.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "The passwords do not match.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name,
      email,
      phone,
      password,
    });

    if (error) {
      setLoading(false);
      if (error.code?.startsWith("USER_ALREADY_EXISTS")) {
        setEmailTaken(true);
      } else if (error.status === 429) {
        setFormError("Too many tries. Please wait a moment and try again.");
      } else if (error.status === 400) {
        setFormError(error.message || "Please check your details.");
      } else {
        setFormError("We couldn’t create your account. Please try again.");
      }
      return;
    }

    toast.success("Account created");
    router.push("/welcome");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
      {formError && <FormError>{formError}</FormError>}
      {emailTaken && (
        <FormError>
          An account with this email already exists.{" "}
          <Link href="/login" className="underline">
            Login instead
          </Link>
        </FormError>
      )}

      <FormInput
        label="Full name"
        name="name"
        autoComplete="name"
        error={errors.name}
      />
      <FormInput
        label="Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email}
      />
      <FormInput
        label="Phone number"
        name="phone"
        type="tel"
        placeholder="+60 12-345 6789"
        autoComplete="tel"
        error={errors.phone}
        hint="Your operator may call when they arrive."
      />
      <div className="grid gap-4.5 sm:grid-cols-2">
        <FormInput
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          error={errors.password}
          hint="At least 8 characters"
        />
        <FormInput
          label="Confirm password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary h-14 w-full text-base"
      >
        {loading ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
