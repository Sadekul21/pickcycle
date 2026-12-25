import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import GoogleButton from "@/components/auth/GoogleButton";
import LoginForm from "@/components/auth/LoginForm";
import FormError from "@/components/shared/FormError";
import { getDashboardLink } from "@/lib/dashboard";
import { getUser } from "@/lib/session";
import { isSafePath } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Login",
};

type Props = {
  searchParams: Promise<{ error?: string; redirect?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const redirectTo = isSafePath(params.redirect) ? params.redirect : undefined;

  const user = await getUser();
  if (user) redirect(redirectTo || getDashboardLink(user.role));

  return (
    <AuthShell
      title="Welcome back"
      text="Log in to book a pickup or check on one."
      image="/images/categories/glass.jpg"
    >
      {params.error && (
        <div className="mb-4.5">
          <FormError>
            {params.error === "account_not_linked"
              ? "This email already has a password. Log in with your email and password."
              : "Google login wasn’t completed. Please try again."}
          </FormError>
        </div>
      )}
      <LoginForm redirectTo={redirectTo} />
      <GoogleButton redirectTo={redirectTo} />
      <p className="mt-6 text-center">
        New to PickCycle?{" "}
        <Link href="/register" className="font-bold underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
