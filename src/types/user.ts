export type Role = "customer" | "operator" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  phone: string;
  role: Role;
  mustChangePassword: boolean;
};
