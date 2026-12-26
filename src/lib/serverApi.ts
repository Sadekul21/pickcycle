import { headers } from "next/headers";
import { auth } from "./auth";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export const getFromApi = async <T>(path: string) => {
  const requestHeaders = await headers();

  try {
    const { token } = await auth.api.getToken({ headers: requestHeaders });
    const res = await fetch(`${apiUrl}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    const data: T | null = res.ok ? await res.json() : null;
    return { data, status: res.status };
  } catch (error) {
    console.error(`Could not load ${path}:`, error);
    return { data: null, status: 500 };
  }
};
