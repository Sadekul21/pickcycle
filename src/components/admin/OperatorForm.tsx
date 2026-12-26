"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import Modal from "@/components/shared/Modal";
import Toggle from "@/components/shared/Toggle";
import { apiFetch } from "@/lib/api";
import { isValidEmail, isValidPhone } from "@/lib/validation";
import type { Operator } from "@/types/people";
import FormButtons from "./FormButtons";

type Props = {
  operator?: Operator;
  onClose: () => void;
};

type Errors = {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  form?: string;
};

type NewOperator = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

const createOperator = async (operator: NewOperator): Promise<Errors> => {
  const res = await fetch("/api/admin/operators", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(operator),
  }).catch(() => null);
  if (res?.ok) return {};

  const data = await res?.json().catch(() => null);
  const message = data?.message || "Something went wrong. Please try again.";
  return res?.status === 409 ? { email: message } : { form: message };
};

export default function OperatorForm({ operator, onClose }: Props) {
  const router = useRouter();
  const [isActive, setIsActive] = useState(operator?.isActive ?? true);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const saveOperator = async (values: NewOperator): Promise<Errors> => {
    if (!operator) return createOperator(values);

    try {
      await apiFetch(`/admin/operators/${operator._id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          isActive,
        }),
      });
      return {};
    } catch (error) {
      return { form: (error as Error).message };
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const values = {
      name: String(formData.get("name")).trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone")).trim(),
      password: String(formData.get("password") ?? ""),
    };

    const newErrors: Errors = {};
    if (!values.name) newErrors.name = "Full name is required.";
    if (!isValidPhone(values.phone)) {
      newErrors.phone = "Enter a valid phone number.";
    }
    if (!operator && !isValidEmail(values.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!operator && values.password.length < 8) {
      newErrors.password = "Use at least 8 characters.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    const saveErrors = await saveOperator(values);
    if (Object.keys(saveErrors).length > 0) {
      setErrors(saveErrors);
      setLoading(false);
      return;
    }

    toast.success(operator ? "Changes saved" : "Operator created");
    onClose();
    router.refresh();
  };

  return (
    <Modal
      title={operator ? `Edit ${operator.name}` : "New operator"}
      onClose={onClose}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        autoComplete="off"
        className="grid gap-4.5"
      >
        <FormInput
          label="Full name"
          name="name"
          placeholder="Daniel Lim"
          maxLength={80}
          defaultValue={operator?.name}
          error={errors.name}
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          placeholder="name@example.com"
          defaultValue={operator?.email}
          disabled={Boolean(operator)}
          error={errors.email}
        />
        <FormInput
          label="Phone number"
          name="phone"
          type="tel"
          placeholder="+60 12-345 6789"
          defaultValue={operator?.phone}
          error={errors.phone}
        />
        {operator ? (
          <Toggle
            label="Active"
            hint="Inactive operators can’t log in or get new pickups."
            checked={isActive}
            onChange={setIsActive}
          />
        ) : (
          <FormInput
            label="Temporary password"
            name="password"
            type="password"
            autoComplete="new-password"
            hint="At least 8 characters. They choose their own at first login."
            error={errors.password}
          />
        )}
        {errors.form && <FormError>{errors.form}</FormError>}
        <FormButtons
          label={operator ? "Save changes" : "Create operator"}
          loading={loading}
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
}
