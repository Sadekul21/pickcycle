import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import PhoneForm from "@/components/auth/PhoneForm";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Add your phone number",
};

export default async function AddPhonePage() {
  const user = await getUser();
  if (!user) redirect("/login");
  if (user.phone) redirect("/");

  return (
    <AuthShell
      title="One more detail"
      text="Google doesn’t share your phone number. Your operator needs it on pickup day."
      image="/images/categories/glass.jpg"
    >
      <PhoneForm />
    </AuthShell>
  );
}
