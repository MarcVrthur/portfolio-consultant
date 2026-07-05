"use client";

import { useState, useRef, useCallback } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NavLink } from "@/components/layout/nav-link";
import { MAIN_NAV, SOCIAL_LINKS, CONSULTANT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

/* ─── Icônes réseaux sociaux (inline SVG) ─── */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/* ─── MobileNav ─── */
type MobileNavProps = {
  className?: string;
};

/**
 * Menu de navigation mobile utilisant le composant Sheet (drawer) de shadcn/ui.
 * Icône burger (Menu) comme déclencheur.
 * Contenu : logo, liens de navigation empilés verticalement, liens sociaux en bas.
 */
export function MobileNav({ className }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    Linkedin: LinkedInIcon,
    Twitter: TwitterIcon,
  };

  const handleLinkClick = useCallback(() => {
    setOpen(false);
    // Retourner le focus au bouton hamburger après fermeture
    setTimeout(() => triggerRef.current?.focus(), 100);
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* ─── Déclencheur ─── */}
      <SheetTrigger
        ref={triggerRef}
        className={cn(
          "inline-flex items-center justify-center rounded-sm p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-black",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2",
          className
        )}
        aria-label="Ouvrir le menu de navigation"
      >
        <Menu className="size-5" />
      </SheetTrigger>

      {/* ─── Contenu du drawer ─── */}
      <SheetContent side="right" className="flex w-full max-w-sm flex-col p-0">
        {/* En-tête du menu mobile : logo et nom */}
        <SheetHeader className="border-b border-gray-200 px-6 py-5">
          <SheetTitle>
            <Link href="/" className="text-lg font-semibold text-black">
              {CONSULTANT_INFO.name}
            </Link>
          </SheetTitle>
          <p className="mt-1 text-xs text-gray-500">
            Audit, Expertise Comptable & Business Development
          </p>
        </SheetHeader>

        {/* Liens de navigation */}
        <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Navigation principale mobile">
          <ul className="flex flex-col gap-1">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  onClick={handleLinkClick}
                  className="block rounded-sm px-3 py-2.5 text-base transition-colors hover:bg-gray-50"
                />
              </li>
            ))}
          </ul>
        </nav>

        {/* Pied du menu : réseaux sociaux */}
        <div className="border-t border-gray-200 px-6 py-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-400">
            Suivez-moi
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((link) => {
              const Icon = socialIcons[link.icon];
              if (!Icon) return null;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="inline-flex items-center justify-center rounded-sm p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-black"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>

          {/* Info de contact rapide */}
          <p className="mt-4 text-xs text-gray-400">
            {CONSULTANT_INFO.email}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
