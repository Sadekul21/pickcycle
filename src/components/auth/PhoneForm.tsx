"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormInput from "@/components/shared/FormInput";
import { authClient } from "@/lib/auth-client";
import { isValidPhone } from "@/lib/validation";

export default function PhoneForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const phone = String(formData.get("phone")).trim();

    if (!isValidPhone(phone)) {
      setError("Enter a valid phone number.");
      return;
    }

    setError("");
    setLoading(true);
    const result = await authClient.updateUser({ phone });

    if (result.error) {
      setLoading(false);
      setError("We couldn’t save your number. Please try again.");
      return;
    }

    toast.success("Phone number saved");
    router.push("/welcome");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
      <FormInput
        label="Phone number"
        name="phone"
        type="tel"
        placeholder="+60 12-345 6789"
        autoComplete="tel"
        error={error}
      />
      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary h-14 w-full text-base"
      >
        {loading ? "Saving..." : "Finish sign-up"}
      </button>
    </form>
  );
}
