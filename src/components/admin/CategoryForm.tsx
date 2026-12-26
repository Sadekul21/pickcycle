"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormError from "@/components/shared/FormError";
import FormInput from "@/components/shared/FormInput";
import FormTextarea from "@/components/shared/FormTextarea";
import ImageInput from "@/components/shared/ImageInput";
import Modal from "@/components/shared/Modal";
import Toggle from "@/components/shared/Toggle";
import { apiFetch } from "@/lib/api";
import type { AdminCategory } from "@/types/category";
import FormButtons from "./FormButtons";

type Props = {
  category?: AdminCategory;
  onClose: () => void;
};

type Errors = {
  name?: string;
  price?: string;
  description?: string;
  image?: string;
  form?: string;
};

export default function CategoryForm({ category, onClose }: Props) {
  const router = useRouter();
  const [image, setImage] = useState(category?.image ?? null);
  const [isActive, setIsActive] = useState(category?.isActive ?? true);
  const [errors, setErrors] = useState<Errors>({});
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name")).trim();
    const price = Number(formData.get("price"));
    const description = String(formData.get("description")).trim();
    const examples = String(formData.get("examples")).split(",");

    const newErrors: Errors = {};
    if (!name) newErrors.name = "Category name is required.";
    if (!(price > 0)) newErrors.price = "Enter a price above 0.";
    if (!description) newErrors.description = "Description is required.";
    if (!image) newErrors.image = "A category image is required.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await apiFetch(
        category ? `/admin/categories/${category._id}` : "/admin/categories",
        {
          method: category ? "PUT" : "POST",
          body: JSON.stringify({
            name,
            pricePerKg: price,
            description,
            examples,
            image,
            isActive,
          }),
        }
      );
      toast.success(category ? "Changes saved" : "Category created");
      onClose();
      router.refresh();
    } catch (error) {
      setErrors({ form: (error as Error).message });
      setLoading(false);
    }
  };

  return (
    <Modal
      title={category ? `Edit ${category.name}` : "New category"}
      wide
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
        <div className="grid items-start gap-4.5 sm:grid-cols-2">
          <FormInput
            label="Category name"
            name="name"
            placeholder="Plastic"
            maxLength={40}
            defaultValue={category?.name}
            error={errors.name}
          />
          <FormInput
            label="Price per kg (RM)"
            name="price"
            type="number"
            inputMode="decimal"
            min={0.01}
            step={0.01}
            placeholder="0.80"
            defaultValue={category?.pricePerKg.toFixed(2)}
            hint="Applies to new requests only."
            error={errors.price}
          />
        </div>
        <FormTextarea
          label="Description"
          name="description"
          placeholder="What it is and how to prepare it"
          maxLength={300}
          defaultValue={category?.description}
          error={errors.description}
        />
        <FormInput
          label="Accepted items"
          name="examples"
          placeholder="Drink bottles, food tubs"
          defaultValue={category?.examples.join(", ")}
          hint="Separate items with commas."
        />
        <ImageInput
          label="Category image"
          value={image}
          onChange={setImage}
          onUploading={setUploading}
          error={errors.image}
        />
        <Toggle
          label="Active"
          hint="Customers can choose this category."
          checked={isActive}
          onChange={setIsActive}
        />
        {errors.form && <FormError>{errors.form}</FormError>}
        <FormButtons
          label={category ? "Save changes" : "Create category"}
          loading={loading}
          disabled={uploading}
          onCancel={onClose}
        />
      </form>
    </Modal>
  );
}
