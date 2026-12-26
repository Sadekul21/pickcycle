import Assistant from "@/components/assistant/Assistant";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { getUser } from "@/lib/session";

export default async function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getUser();
  const isCustomer = user?.role === "customer";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={user} />
      <div className="flex-1">{children}</div>
      <div className={`bg-deep ${isCustomer ? "pb-14" : ""}`}>
        <Footer />
      </div>
      {isCustomer && <Assistant />}
    </div>
  );
}
