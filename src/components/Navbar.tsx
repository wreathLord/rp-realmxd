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
        className="mx-auto w-full max-w-[1080px] px-4 py-3 sm:px-6 sm:py-4 lg:px-8"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
          <Link
            href="/"
            className="font-headings text-[0.72rem] tracking-[0.34em] text-accent-primary sm:text-[0.82rem] md:text-sm"
          >
            THE CROW . WIKI
          </Link>
          <div className="-mx-4 overflow-x-auto border-t border-accent-secondary pt-3 sm:-mx-6 sm:pt-4 md:mx-0 md:overflow-visible md:border-t-0 md:pt-0">
            <ul className="flex min-w-max gap-5 px-4 sm:gap-6 sm:px-6 md:w-auto md:justify-end md:px-0 lg:gap-8">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`font-headings text-[0.62rem] tracking-[0.24em] transition-colors sm:text-[0.68rem] ${
                        active ? "text-accent-primary" : "text-text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
