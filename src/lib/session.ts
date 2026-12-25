import { cache } from "react";
import { headers } from "next/headers";
import type { Role, User } from "@/types/user";
import { auth } from "./auth";

export const getUser = cache(async (): Promise<User | null> => {
  const requestHeaders = await headers();

  try {
    const session = await auth.api.getSession({ headers: requestHeaders });
    if (!session) return null;

    const { id, name, email, image, phone, role } = session.user;
    return {
      id,
      name,
      email,
      image: image ?? null,
      phone: phone ?? "",
      role: (role ?? "customer") as Role,
    };
  } catch (error) {
    console.error("Could not read the session:", error);
    return null;
  }
});
