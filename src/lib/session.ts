import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Role, User } from "@/types/user";
import { auth } from "./auth";

export const getUser = cache(async (): Promise<User | null> => {
  const requestHeaders = await headers();

  try {
    const session = await auth.api.getSession({ headers: requestHeaders });
    if (!session || session.user.isActive === false) return null;

    const { id, name, email, image, phone, role } = session.user;
    return {
      id,
      name,
      email,
      image: image ?? null,
      phone: phone ?? "",
      role: (role ?? "customer") as Role,
      mustChangePassword: session.user.mustChangePassword === true,
    };
  } catch (error) {
    console.error("Could not read the session:", error);
    return null;
  }
});

export const requireRole = async (role: Role) => {
  const user = await getUser();

  if (!user) redirect("/unauthorized");
  if (user.role !== role) redirect("/access-denied");
  if (user.mustChangePassword) redirect("/set-password");
  if (role === "customer" && !user.phone) redirect("/add-phone");

  return user;
};
