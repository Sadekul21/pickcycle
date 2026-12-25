import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";

const exploreLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Categories", href: "/categories" },
];

const categoryLinks = [
  { name: "Plastic", href: "/categories/plastic" },
  { name: "Paper", href: "/categories/paper" },
  { name: "Glass", href: "/categories/glass" },
  { name: "Organic", href: "/categories/organic" },
];

export default function Footer() {
  return (
    <footer className="bg-deep text-[15px] text-haze">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 pt-16 pb-9 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 mb-5 max-w-[310px]">
            Pick up. Recycle. Make an impact. Waste collection for homes and
            businesses.
          </p>
          <SocialLinks />
        </div>

        <div>
          <h2 className="mb-2 text-[15px] tracking-normal text-soft">Explore</h2>
          <ul>
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center hover:text-lime"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-2 text-[15px] tracking-normal text-soft">
            We collect
          </h2>
          <ul>
            {categoryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center hover:text-lime"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-2 text-[15px] tracking-normal text-soft">Contact</h2>
          <a
            href="mailto:hello@pickcycle.example"
            className="flex min-h-11 w-fit items-center gap-3 hover:text-lime"
          >
            <Mail size={18} className="shrink-0 text-lime" />
            hello@pickcycle.example
          </a>
          <a
            href="tel:+60355500100"
            className="flex min-h-11 w-fit items-center gap-3 hover:text-lime"
          >
            <Phone size={18} className="shrink-0 text-lime" />
            +60 3-5550 0100
          </a>
          <p className="flex min-h-11 items-center gap-3">
            <MapPin size={18} className="shrink-0 text-lime" />
            Kuala Lumpur, Malaysia
          </p>
        </div>
      </div>

      <div className="container-page pb-8">
        <div className="flex flex-col gap-x-7 gap-y-2 border-t border-pine pt-5 md:flex-row md:items-center">
          <p className="md:mr-auto">© 2026 PickCycle. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-7">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-11 items-center hover:text-lime"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex min-h-11 items-center hover:text-lime"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
