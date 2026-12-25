import { headers } from "next/headers";
import PageTitle from "@/components/dashboard/PageTitle";
import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/session";
import type { Role } from "@/types/user";
import ChangePassword from "./ChangePassword";
import ProfileForm from "./ProfileForm";

type Props = {
  role: Role;
};

export default async function ProfileView({ role }: Props) {
  const user = await requireRole(role);

  const requestHeaders = await headers();
  const [session, accounts] = await Promise.all([
    auth.api.getSession({ headers: requestHeaders }),
    auth.api.listUserAccounts({ headers: requestHeaders }),
  ]);

  const hasPassword = accounts.some(
    (account) => account.providerId === "credential"
  );
  const memberSince = session?.user.createdAt.toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <PageTitle>Profile</PageTitle>
      <div className="grid items-start gap-4 lg:grid-cols-[1.9fr_1fr]">
        <ProfileForm user={user} />

        <section className="rounded-2xl border border-line bg-white p-5 md:p-6">
          <h2 className="mb-5 text-xl">Account</h2>
          <dl className="grid gap-4 text-[15px]">
            <div>
              <dt className="text-muted">Account type</dt>
              <dd className="font-bold capitalize">{user.role}</dd>
            </div>
            <div>
              <dt className="text-muted">Member since</dt>
              <dd className="font-bold">{memberSince}</dd>
            </div>
            <div>
              <dt className="text-muted">Login</dt>
              <dd className="font-bold">
                {hasPassword ? "Email and password" : "Google"}
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            {hasPassword ? (
              <ChangePassword />
            ) : (
              <p className="text-sm text-muted">
                You log in with Google, so there is no password to change here.
              </p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
