"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import FormInput from "@/components/shared/FormInput";
import Modal from "@/components/shared/Modal";
import { authClient } from "@/lib/auth-client";

type Errors = {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
};

export default function ChangePassword() {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const closeModal = () => {
    setOpen(false);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const currentPassword = String(formData.get("currentPassword"));
    const newPassword = String(formData.get("newPassword"));
    const confirmPassword = String(formData.get("confirmPassword"));

    const newErrors: Errors = {};
    if (!currentPassword) {
      newErrors.currentPassword = "Enter your current password.";
    }
    if (newPassword.length < 8) {
      newErrors.newPassword = "Use at least 8 characters.";
    }
    if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "The passwords do not match.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    const { error } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
    });
    setLoading(false);

    if (error?.code === "INVALID_PASSWORD") {
      setErrors({ currentPassword: "That is not your current password." });
      return;
    }
    if (error) {
      toast.error("We couldn’t change your password. Please try again.");
      return;
    }

    toast.success("Password changed");
    closeModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="h-12 w-full cursor-pointer rounded-xl border border-edge text-[15px] font-bold hover:bg-soft"
      >
        Change password
      </button>

      {open && (
        <Modal
          title="Change password"
          text="Use at least 8 characters."
          onClose={closeModal}
        >
          <form onSubmit={handleSubmit} noValidate className="grid gap-4.5">
            <FormInput
              label="Current password"
              name="currentPassword"
              type="password"
              autoComplete="current-password"
              error={errors.currentPassword}
            />
            <FormInput
              label="New password"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              error={errors.newPassword}
            />
            <FormInput
              label="Confirm new password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword}
            />

            <div className="mt-1 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="h-12 cursor-pointer rounded-xl border border-edge px-5 text-[15px] font-bold hover:bg-soft"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary h-12 px-5 text-[15px]"
              >
                {loading ? "Saving..." : "Change password"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
