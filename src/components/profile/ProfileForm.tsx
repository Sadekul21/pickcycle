"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import toast from "react-hot-toast";
import FormInput from "@/components/shared/FormInput";
import UserAvatar from "@/components/shared/UserAvatar";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";
import { isValidPhone } from "@/lib/validation";
import type { User } from "@/types/user";

type Props = {
  user: User;
};

type Errors = {
  name?: string;
  phone?: string;
  image?: string;
};

export default function ProfileForm({ user }: Props) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(user.image);
  const [errors, setErrors] = useState<Errors>({});
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setErrors({});
    setUploading(true);
    try {
      setImage(await uploadImage(file));
      toast.success("Photo uploaded. Save your changes to keep it.");
    } catch (error) {
      setErrors({ image: (error as Error).message });
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name")).trim();
    const phone = String(formData.get("phone")).trim();

    const newErrors: Errors = {};
    if (!name) newErrors.name = "Name is required.";
    if (!isValidPhone(phone)) newErrors.phone = "Enter a valid phone number.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSaving(true);
    const { error } = await authClient.updateUser({
      name,
      phone,
      ...(image && image !== user.image ? { image } : {}),
    });
    setSaving(false);

    if (error) {
      toast.error("We couldn’t save your profile. Please try again.");
      return;
    }

    toast.success("Profile saved");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-white p-5 md:p-6"
    >
      <h2 className="mb-5 text-xl">Your details</h2>

      <div className="mb-6 flex flex-wrap items-center gap-5">
        <UserAvatar name={user.name} image={image} size={104} />
        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhoto}
            aria-label="Profile photo"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="flex h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-edge px-4 text-[15px] font-bold hover:bg-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <Upload size={18} />
            )}
            {uploading ? "Uploading..." : "Upload photo"}
          </button>
          <p className="mt-2 text-sm text-muted">
            Optional. JPG, PNG or WebP, up to 4 MB.
          </p>
          {errors.image && (
            <p role="alert" className="mt-1 text-sm font-semibold text-rust">
              {errors.image}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4.5 lg:grid-cols-2">
        <FormInput
          label="Full name"
          name="name"
          defaultValue={user.name}
          autoComplete="name"
          error={errors.name}
        />
        <FormInput
          label="Phone number"
          name="phone"
          type="tel"
          defaultValue={user.phone}
          autoComplete="tel"
          error={errors.phone}
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          defaultValue={user.email}
          hint="Your email can’t be changed."
          disabled
        />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={saving || uploading}
          className="btn btn-primary h-13 w-full px-6 text-base sm:w-auto"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
