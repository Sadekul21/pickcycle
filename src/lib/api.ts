const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const getToken = async () => {
  const res = await fetch("/api/auth/token");
  if (!res.ok) throw new Error("Please log in again.");

  const { token } = await res.json();
  return token as string;
};

export const apiFetch = async <T>(
  path: string,
  options: RequestInit = {}
): Promise<T> => {
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${await getToken()}`);
  if (typeof options.body === "string") {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${apiUrl}${path}`, { ...options, headers });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || "Something went wrong. Please try again.");
  }
  return data;
};
