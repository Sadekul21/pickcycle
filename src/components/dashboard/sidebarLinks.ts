import {
  Bell,
  ChartColumn,
  CreditCard,
  House,
  List,
  MapPin,
  Plus,
  RefreshCw,
  Tag,
  Truck,
  UserRound,
  UsersRound,
  Warehouse,
} from "lucide-react";

export const sidebarLinks = {
  customer: [
    { name: "Overview", href: "/dashboard", icon: House },
    { name: "Request pickup", href: "/dashboard/request-pickup", icon: Plus },
    { name: "My requests", href: "/dashboard/requests", icon: List },
    { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
    { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
    { name: "Profile", href: "/dashboard/profile", icon: UserRound },
  ],
  operator: [
    { name: "Overview", href: "/operator/dashboard", icon: House },
    { name: "Assigned requests", href: "/operator/requests", icon: Truck },
    { name: "Recycling", href: "/operator/recycling", icon: RefreshCw },
    { name: "Notifications", href: "/operator/notifications", icon: Bell },
    { name: "Profile", href: "/operator/profile", icon: UserRound },
  ],
  admin: [
    { name: "Overview", href: "/admin/dashboard", icon: House },
    { name: "Reports", href: "/admin/reports", icon: ChartColumn },
    { name: "Requests", href: "/admin/requests", icon: List },
    { name: "Categories", href: "/admin/categories", icon: Tag },
    { name: "Areas", href: "/admin/areas", icon: MapPin },
    { name: "Operators", href: "/admin/operators", icon: Truck },
    { name: "Customers", href: "/admin/customers", icon: UsersRound },
    {
      name: "Recycling centers",
      href: "/admin/recycling-centers",
      icon: Warehouse,
    },
    { name: "Notifications", href: "/admin/notifications", icon: Bell },
    { name: "Profile", href: "/admin/profile", icon: UserRound },
  ],
};
