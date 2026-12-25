import type { Area } from "@/types/area";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export const getAreas = async (): Promise<Area[] | null> => {
  try {
    const res = await fetch(`${apiUrl}/areas`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
};
