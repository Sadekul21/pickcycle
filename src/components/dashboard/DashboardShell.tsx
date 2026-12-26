"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, PanelLeft, X } from "lucide-react";
import toast from "react-hot-toast";
import Assistant from "@/components/assistant/Assistant";
import NotificationBell from "@/components/notifications/NotificationBell";
import Logo from "@/components/shared/Logo";
import ProfileMenu from "@/components/shared/ProfileMenu";
import UserAvatar from "@/components/shared/UserAvatar";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { User } from "@/types/user";
import { sidebarLinks } from "./sidebarLinks";

type Props = {
  user: User;
  children: React.ReactNode;
};

export default function DashboardShell({ user, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const links = sidebarLinks[user.role];
  const notificationsLink =
    links.find(({ name }) => name === "Notifications")?.href ?? "/";

  useEffect(() => {
    const loadUnread = async () => {
      try {
        const { count } = await apiFetch<{ count: number }>(
          "/notifications/unread-count"
        );
        setUnread(count);
      } catch {
        setUnread(0);
      }
    };

    loadUnread();
    window.addEventListener("focus", loadUnread);
    window.addEventListener("notifications-read", loadUnread);
    return () => {
      window.removeEventListener("focus", loadUnread);
      window.removeEventListener("notifications-read", loadUnread);
    };
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error("We couldn’t log you out. Please try again.");
      return;
    }

    toast.success("You’re logged out");
    router.push("/");
    router.refresh();
  };

  const labelClass = collapsed ? "hidden" : "hidden xl:inline";
  const itemClass = `flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 text-[15px] font-semibold ${
    collapsed ? "justify-center" : "justify-center xl:justify-start"
  }`;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col overflow-y-auto bg-forest px-4 py-6 text-soft md:flex ${
          collapsed ? "w-20" : "w-20 xl:w-62"
        }`}
      >
        <div className={collapsed ? "hidden" : "hidden pl-2 xl:block"}>
          <Logo />
        </div>
        <Link
          href="/"
          aria-label="PickCycle home"
          className={`mx-auto flex size-11 items-center justify-center ${
            collapsed ? "" : "xl:hidden"
          }`}
        >
          <Image src="/logo-light.svg" alt="" width={34} height={34} />
        </Link>

        <nav className="mt-6 grid gap-1.5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              title={link.name}
              aria-label={link.name}
              className={`${itemClass} ${
                isActive(link.href) ? "bg-lime text-forest" : "hover:bg-pine"
              }`}
            >
              <link.icon size={20} className="shrink-0" />
              <span className={labelClass}>{link.name}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto grid gap-1.5 pt-6">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand menu" : "Collapse menu"}
            aria-label={collapsed ? "Expand menu" : "Collapse menu"}
            className={`${itemClass} max-xl:hidden hover:bg-pine`}
          >
            <PanelLeft size={20} className="shrink-0" />
            <span className={labelClass}>Collapse menu</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            title="Log out"
            aria-label="Log out"
            className={`${itemClass} hover:bg-pine`}
          >
            <LogOut size={20} className="shrink-0" />
            <span className={labelClass}>Log out</span>
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-17 items-center justify-between bg-forest px-4 text-soft md:hidden">
        <Logo />
        <div className="flex gap-2">
          <NotificationBell
            href={notificationsLink}
            unread={unread}
            className="size-11 bg-pine"
          />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-pine"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="flex w-[290px] max-w-[85%] flex-col overflow-y-auto overscroll-contain bg-forest p-4 text-soft">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-pine"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="mt-5 grid gap-1.5">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex min-h-12 items-center gap-3.5 rounded-xl px-4 font-semibold ${
                    isActive(link.href) ? "bg-lime text-forest" : ""
                  }`}
                >
                  <link.icon size={21} /> {link.name}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6">
              <div className="flex items-center gap-3 border-t border-pine pt-4">
                <UserAvatar name={user.name} image={user.image} size={44} />
                <div className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate">{user.name}</b>
                  <span className="text-sm text-haze capitalize">
                    {user.role}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Log out"
                  className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-pine"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-forest/60" onClick={closeMenu} />
        </div>
      )}

      <main
        className={`relative min-w-0 flex-1 px-4 pt-6 md:px-7 xl:px-9 ${
          user.role === "customer" ? "pb-24" : "pb-6"
        }`}
      >
        <div className="absolute top-6 right-7 hidden items-center gap-3 md:flex xl:right-9">
          <NotificationBell
            href={notificationsLink}
            unread={unread}
            className="size-12 border border-line bg-white hover:bg-soft"
          />
          <ProfileMenu user={user} onLogout={handleLogout} />
        </div>
        {children}
      </main>
      {user.role === "customer" && <Assistant />}
    </div>
  );
}
