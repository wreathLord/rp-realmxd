"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "/world", label: "WORLD" },
  { href: "/members", label: "MEMBERS" },
  { href: "/rulebook", label: "RULEBOOK" },
  { href: "/forum", label: "FORUM" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/world") {
    return pathname === "/" || pathname.startsWith("/world");
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-accent-secondary bg-bg-base">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1080px] flex-col items-start gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-6 md:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="font-headings text-sm tracking-[0.28em] text-accent-primary sm:text-base"
        >
          THE CROW . WIKI
        </Link>
        <ul className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 md:w-auto md:justify-end lg:gap-x-8">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`font-headings text-[0.68rem] tracking-[0.24em] transition-colors ${
                    active ? "text-accent-primary" : "text-text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
