import type { Metadata } from "next";
import ProfileView from "@/components/profile/ProfileView";

export const metadata: Metadata = {
  title: "Profile",
};

export default function AdminProfilePage() {
  return <ProfileView role="admin" />;
}
