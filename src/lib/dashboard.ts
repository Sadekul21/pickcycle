import type { Role } from "@/types/user";

const dashboardLinks = {
  customer: "/dashboard",
  operator: "/operator/dashboard",
  admin: "/admin/dashboard",
};

const profileLinks = {
  customer: "/dashboard/profile",
  operator: "/operator/profile",
  admin: "/admin/profile",
};

export const getDashboardLink = (role: Role) => dashboardLinks[role];

export const getProfileLink = (role: Role) => profileLinks[role];
