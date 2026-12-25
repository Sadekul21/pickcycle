import type { Category } from "@/types/category";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export const getCategories = async (): Promise<Category[] | null> => {
  try {
    const res = await fetch(`${apiUrl}/categories`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
};
