"use client";

import { useState } from "react";
import type { AdminCategory } from "@/types/category";
import CategoryForm from "./CategoryForm";

type Props = {
  category: AdminCategory;
};

export default function EditCategoryButton({ category }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-primary h-12 px-5 text-[15px]"
      >
        Edit
      </button>
      {open && (
        <CategoryForm category={category} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
