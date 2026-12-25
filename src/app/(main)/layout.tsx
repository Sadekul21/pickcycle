import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { getUser } from "@/lib/session";

export default async function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getUser();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={user} />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
