"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { uploadImage } from "@/lib/upload";

type Props = {
  label: string;
  value: string | null;
  error?: string;
  onChange: (image: string | null) => void;
  onUploading?: (uploading: boolean) => void;
};

const buttonClass =
  "h-11 cursor-pointer rounded-xl border border-edge px-4 text-[15px] font-bold hover:bg-soft";

export default function ImageInput({
  label,
  value,
  error,
  onChange,
  onUploading,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const errorText = uploadError || error;

  const chooseFile = () => fileRef.current?.click();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadError("");
    setUploading(true);
    onUploading?.(true);
    try {
      onChange(await uploadImage(file));
    } catch (error) {
      setUploadError((error as Error).message);
    }
    setUploading(false);
    onUploading?.(false);
  };

  return (
    <div>
      <p className="mb-1.5 text-[15px] font-bold">{label}</p>
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFile}
        aria-label={label}
        className="hidden"
      />

      {value && !uploading ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-edge p-3">
          <Image
            src={value}
            alt=""
            width={88}
            height={66}
            className="h-[66px] w-[88px] rounded-lg object-cover"
          />
          <button type="button" onClick={chooseFile} className={buttonClass}>
            Change
          </button>
          <button
            type="button"
            onClick={() => onChange(null)}
            className={buttonClass}
          >
            Remove
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={chooseFile}
          disabled={uploading}
          className={`flex min-h-23 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border-[1.5px] border-dashed bg-soft px-4 text-[15px] font-bold disabled:cursor-not-allowed ${
            errorText ? "border-rust" : "border-edge"
          }`}
        >
          {uploading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <Upload size={20} />
          )}
          {uploading ? "Uploading photo" : "Choose an image"}
        </button>
      )}

      {errorText && (
        <p role="alert" className="mt-1.5 text-sm font-semibold text-rust">
          {errorText}
        </p>
      )}
      <p className="mt-1.5 text-sm text-muted">JPG, PNG or WebP, up to 4 MB.</p>
    </div>
  );
}
