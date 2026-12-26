"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import FormTextarea from "@/components/shared/FormTextarea";
import Modal from "@/components/shared/Modal";
import Toggle from "@/components/shared/Toggle";
import { apiFetch } from "@/lib/api";
import type { AdminArea } from "@/types/area";
import FormButtons from "./FormButtons";

type Props = {
  area?: AdminArea;
  onClose: () => void;
};

type Errors = {
  name?: string;
  city?: string;
  description?: string;
  form?: string;
};

export default function AreaForm({ area, onClose }: Props) {
  const router = useRouter();
  const [isActive, setIsActive] = useState(area?.isActive ?? true);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name")).trim();
    const city = String(formData.get("city")).trim();
    const description = String(formData.get("description")).trim();

    const newErrors: Errors = {};
    if (!name) newErrors.name = "Area name is required.";
    if (!city) newErrors.city = "City or district is required.";
    if (!description) newErrors.description = "Description is required.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await apiFetch(area ? `/admin/areas/${area._id}` : "/admin/areas", {
        method: area ? "PUT" : "POST",
        body: JSON.stringify({ name, city, description, isActive }),
      });
      toast.success(area ? "Changes saved" : "Area created");
      onClose();
      router.refresh();
    } catch (error) {
      setErrors({ form: (error as Error).message });
      setLoading(false);
    }
  };

  return (
    <Modal title={area ? `Edit ${area.name}` : "New area"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
        <FormInput
          label="Area name"
          name="name"
          placeholder="Bangsar"
          maxLength={60}
          defaultValue={area?.name}
          error={errors.name}
        />
        <FormInput
          label="City or district"
          name="city"
          placeholder="Kuala Lumpur"
          maxLength={60}
          defaultValue={area?.city}
          error={errors.city}
        />
        <FormTextarea
          label="Short description"
          name="description"
          placeholder="Streets or neighbourhoods covered"
          maxLength={200}
          defaultValue={area?.description}
          error={errors.description}
        />
        <Toggle
          label="Active"
          hint="Customers can request pickups here."
          checked={isActive}
          onChange={setIsActive}
        />
        {errors.form && <FormError>{errors.form}</FormError>}
        <FormButtons
          label={area ? "Save changes" : "Create area"}
          loading={loading}
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
}
