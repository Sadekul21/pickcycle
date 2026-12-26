"use client";

import { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FormSelect from "@/components/shared/FormSelect";
import type { AdminArea } from "@/types/area";
import type { AdminCategory } from "@/types/category";

type Props = {
  areas: AdminArea[];
  categories: AdminCategory[];
};

export default function ReportFilters({ areas, categories }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    const params = new URLSearchParams(searchParams);
    if (value) params.set(name, value);
    else params.delete(name);

    startTransition(() => {
      router.replace(`/admin/reports?${params}`, { scroll: false });
    });
  };

  return (
    <div
      aria-busy={pending}
      className={`mb-5 grid gap-3.5 md:grid-cols-3 ${pending ? "opacity-60" : ""}`}
    >
      <FormSelect
        label="Period"
        name="months"
        value={searchParams.get("months") ?? ""}
        onChange={handleChange}
      >
        <option value="">Last 6 months</option>
        <option value="3">Last 3 months</option>
        <option value="1">This month</option>
      </FormSelect>
      <FormSelect
        label="Area"
        name="area"
        value={searchParams.get("area") ?? ""}
        onChange={handleChange}
      >
        <option value="">All areas</option>
        {areas.map(({ _id, name }) => (
          <option key={_id} value={_id}>
            {name}
          </option>
        ))}
      </FormSelect>
      <FormSelect
        label="Material"
        name="material"
        value={searchParams.get("material") ?? ""}
        onChange={handleChange}
      >
        <option value="">All materials</option>
        {categories.map(({ _id, name }) => (
          <option key={_id} value={_id}>
            {name}
          </option>
        ))}
      </FormSelect>
    </div>
  );
}
