import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import GoogleButton from "@/components/auth/GoogleButton";
import RegisterForm from "@/components/auth/RegisterForm";
import { getDashboardLink } from "@/lib/dashboard";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Register",
};

export default async function RegisterPage() {
  const user = await getUser();
  if (user) redirect(getDashboardLink(user.role));

  return (
    <AuthShell
      title="Create your account"
      text="It takes a minute. You can book your first pickup right after."
      image="/images/categories/plastic.jpg"
    >
      <RegisterForm />
      <GoogleButton />
      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link href="/login" className="font-bold underline">
          Login
        </Link>
      </p>
    </AuthShell>
  );
}
