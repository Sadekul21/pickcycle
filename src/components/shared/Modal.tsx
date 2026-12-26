"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

type Props = {
  title: string;
  text?: string;
  wide?: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({
  title,
  text,
  wide,
  onClose,
  children,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label={title}
      className={`mx-0 mt-auto mb-0 max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-white p-5 text-forest backdrop:bg-forest/65 sm:m-auto sm:rounded-3xl sm:p-7 ${
        wide ? "sm:max-w-[620px]" : "sm:max-w-[480px]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="pt-1.5 text-[26px]">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line hover:bg-soft"
        >
          <X size={20} />
        </button>
      </div>
      {text && <p className="mt-1 text-muted">{text}</p>}
      <div className="mt-5">{children}</div>
    </dialog>
  );
}
