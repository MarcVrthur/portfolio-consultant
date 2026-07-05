"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  label: string;
  onClick?: () => void;
  className?: string;
};

/**
 * Lien de navigation avec indication de page active.
 * Actif : texte noir + semibold + soulignement brand.
 * Inactif : texte gris avec transition au survol.
 */
export function NavLink({ href, label, onClick, className }: NavLinkProps) {
  const pathname = usePathname();

  const isActive =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "relative inline-block py-1 text-sm transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 rounded-xs",
        isActive
          ? "text-black font-semibold"
          : "text-gray-600 hover:text-black font-medium",
        className
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
      {isActive && (
        <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-signature-800" />
      )}
    </Link>
  );
}
