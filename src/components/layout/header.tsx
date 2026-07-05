"use client";

import Link from "next/link";
import { NavLink } from "@/components/layout/nav-link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { MAIN_NAV, CONSULTANT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b transition-shadow duration-300",
        scrolled ? "border-gray-200 shadow-sm" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          aria-label={`${CONSULTANT_INFO.name} — Accueil`}
        >
          {/* TODO: remplacer par un vrai logo */}
          <span className="text-lg font-semibold tracking-tight text-black">
            {CONSULTANT_INFO.name.split(" ").map((part, i) => (
              <span key={i}>
                {i > 0 && " "}
                {i === 0 ? (
                  <span className="font-bold">{part}</span>
                ) : (
                  <span className="font-light text-gray-700">{part}</span>
                )}
              </span>
            ))}
          </span>
        </Link>

        {/* Navigation desktop */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navigation principale"
        >
          {MAIN_NAV.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              className="px-3 py-2"
            />
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center rounded-sm bg-brand-800 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-signature-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 md:inline-flex"
          >
            Contact
          </Link>
          <MobileNav className="md:hidden" />
        </div>
      </div>
    </header>
  );
}

export default Header;
