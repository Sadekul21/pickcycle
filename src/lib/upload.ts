import { apiFetch } from "./api";

const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxSize = 4 * 1024 * 1024;

export const uploadImage = async (file: File) => {
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Use a JPG, PNG or WebP image.");
  }
  if (file.size > maxSize) {
    throw new Error("The image must be 4 MB or smaller.");
  }

  const formData = new FormData();
  formData.append("image", file);

  const { url } = await apiFetch<{ url: string }>("/uploads", {
    method: "POST",
    body: formData,
  });
  return url;
};
