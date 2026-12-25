"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Categories", href: "/waste-categories" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-forest text-soft">
      <nav className="container-page flex h-[78px] items-center justify-between gap-6">
        <Logo />

        <ul className="hidden items-center gap-8 text-[15px] font-semibold lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`py-2.5 transition-colors hover:text-lime ${
                  isActive(link.href) ? "text-lime" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="flex h-11 items-center rounded-xl px-5 text-[15px] font-bold hover:bg-pine"
          >
            Login
          </Link>
          <Link href="/register" className="btn btn-primary h-11 px-5 text-[15px]">
            Register
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-pine lg:hidden"
        >
          <Menu size={22} />
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-forest px-5 pb-7 md:px-8 lg:hidden">
          <div className="flex h-[78px] shrink-0 items-center justify-between">
            <div onClick={closeMenu}>
              <Logo />
            </div>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-pine"
            >
              <X size={22} />
            </button>
          </div>

          <ul className="mt-3">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-pine">
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={`block py-3 text-3xl font-extrabold tracking-tight ${
                    isActive(link.href) ? "text-lime" : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto grid gap-3 pt-10">
            <Link
              href="/register"
              onClick={closeMenu}
              className="btn btn-primary h-14 text-base"
            >
              Register
            </Link>
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex h-14 items-center justify-center rounded-xl border border-edge font-bold"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
