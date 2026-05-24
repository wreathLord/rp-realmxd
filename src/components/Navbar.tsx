"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "/", label: "WORLD" },
  { href: "/members", label: "MEMBERS" },
  { href: "/rulebook", label: "RULEBOOK" },
  { href: "/forum", label: "FORUM" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-accent-secondary bg-bg-base">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-5 md:px-8"
      >
        <Link
          href="/"
          className="font-headings text-base tracking-[0.22em] text-accent-primary md:text-lg"
        >
          THE CROW . WIKI
        </Link>
        <ul className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`font-headings text-xs tracking-[0.2em] ${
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
