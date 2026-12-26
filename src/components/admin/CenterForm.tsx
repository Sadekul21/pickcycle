"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import Modal from "@/components/shared/Modal";
import Toggle from "@/components/shared/Toggle";
import { apiFetch } from "@/lib/api";
import { isValidPhone } from "@/lib/validation";
import type { AdminCategory } from "@/types/category";
import type { AdminCenter } from "@/types/center";
import FormButtons from "./FormButtons";

type Props = {
  center?: AdminCenter;
  categories: AdminCategory[];
  onClose: () => void;
};

type Errors = {
  name?: string;
  address?: string;
  phone?: string;
  form?: string;
};

export default function CenterForm({ center, categories, onClose }: Props) {
  const router = useRouter();
  const [isActive, setIsActive] = useState(center?.isActive ?? true);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const savedMaterials = center?.materials.map(({ _id }) => _id) ?? [];
  const choices = categories.filter(
    (category) => category.isActive || savedMaterials.includes(category._id)
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name")).trim();
    const address = String(formData.get("address")).trim();
    const phone = String(formData.get("phone")).trim();
    const materials = formData.getAll("materials");

    const newErrors: Errors = {};
    if (!name) newErrors.name = "Center name is required.";
    if (!address) newErrors.address = "Address is required.";
    if (phone && !isValidPhone(phone)) {
      newErrors.phone = "Enter a valid phone number, or leave it empty.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await apiFetch(
        center ? `/admin/centers/${center._id}` : "/admin/centers",
        {
          method: center ? "PUT" : "POST",
          body: JSON.stringify({ name, address, phone, materials, isActive }),
        }
      );
      toast.success(center ? "Changes saved" : "Center created");
      onClose();
      router.refresh();
    } catch (error) {
      setErrors({ form: (error as Error).message });
      setLoading(false);
    }
  };

  return (
    <Modal
      title={center ? `Edit ${center.name}` : "New recycling center"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
        <FormInput
          label="Center name"
          name="name"
          placeholder="Name of the center"
          maxLength={80}
          defaultValue={center?.name}
          error={errors.name}
        />
        <FormInput
          label="Address"
          name="address"
          placeholder="Street, city, state"
          maxLength={200}
          defaultValue={center?.address}
          error={errors.address}
        />
        <FormInput
          label="Phone (optional)"
          name="phone"
          type="tel"
          placeholder="+60 3-5555 0100"
          defaultValue={center?.phone}
          error={errors.phone}
        />
        <fieldset className="min-w-0">
          <legend className="text-[15px] font-bold">Materials</legend>
          <div className="flex flex-wrap gap-x-5.5">
            {choices.map((category) => (
              <label
                key={category._id}
                className="flex min-h-11 cursor-pointer items-center gap-2.5 font-semibold"
              >
                <input
                  type="checkbox"
                  name="materials"
                  value={category._id}
                  defaultChecked={savedMaterials.includes(category._id)}
                  className="size-5 accent-forest"
                />
                {category.name}
              </label>
            ))}
          </div>
          <p className="mt-1 text-sm text-muted">
            Leave all empty if the center takes everything.
          </p>
        </fieldset>
        <Toggle
          label="Active"
          hint="Operators can choose this center."
          checked={isActive}
          onChange={setIsActive}
        />
        {errors.form && <FormError>{errors.form}</FormError>}
        <FormButtons
          label={center ? "Save changes" : "Create center"}
          loading={loading}
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
}
