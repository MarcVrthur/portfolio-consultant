import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { Container } from "@/components/shared/container";
import { Separator } from "@/components/ui/separator";
import { SOCIAL_LINKS, CONSULTANT_INFO, MAIN_NAV } from "@/lib/constants";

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

/* ─── Footer ─── */

/**
 * Pied de page complet.
 * Fond navy foncé, 4 colonnes sur desktop, empilées sur mobile.
 * Col 1 : Logo + description + réseaux sociaux + newsletter
 * Col 2 : Navigation
 * Col 3 : Services
 * Col 4 : Contact
 * Barre inférieure : copyright + liens légaux
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    Linkedin: LinkedInIcon,
    Twitter: TwitterIcon,
  };

  /* ─── Liste des services pour le footer ─── */
  const footerServices = [
    { label: "Audit Financier", href: "/services#audit-financier" },
    { label: "Tenue Comptable", href: "/services#tenue-comptable" },
    { label: "Business Planning", href: "/services#business-planning" },
    { label: "Structuration Financière", href: "/services#structuration-financiere" },
    { label: "Formation", href: "/services#formation" },
  ];

  /* ─── Liens légaux ─── */
  const legalLinks = [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
  ];

  return (
    <footer className="bg-brand-800 text-white">
      {/* ─── Contenu principal ─── */}
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* ─── Colonne 1 : Logo + Description + Réseaux + Newsletter ─── */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo / Nom */}
            <Link
              href="/"
              className="inline-block rounded-sm text-xl font-semibold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800"
            >
              {CONSULTANT_INFO.name}
            </Link>

            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              Consultant senior spécialisé en audit financier, expertise
              comptable et business development. J&apos;accompagne les
              entreprises et institutions en Afrique de l&apos;Ouest dans leurs
              projets de croissance et de structuration financière.
            </p>

            {/* Réseaux sociaux */}
            <div className="mt-4 flex items-center gap-2">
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
                    className="inline-flex items-center justify-center rounded-sm p-2 text-gray-400 transition-colors hover:bg-brand-900 hover:text-gray-300"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-medium text-white">
                Rester informé(e)
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* ─── Colonne 2 : Navigation ─── */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-300 transition-colors hover:text-gray-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Colonne 3 : Services ─── */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-gray-300 transition-colors hover:text-gray-300"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Colonne 4 : Contact ─── */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Contact
            </h4>
            <ul className="mt-4 space-y-3">
              {/* Email */}
              <li>
                <a
                  href={`mailto:${CONSULTANT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-gray-300 transition-colors hover:text-gray-300"
                >
                  <Mail className="size-4 shrink-0 text-gray-400" />
                  {CONSULTANT_INFO.email}
                </a>
              </li>
              {/* Téléphone */}
              <li>
                <a
                  href={`tel:${CONSULTANT_INFO.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2.5 text-sm text-gray-300 transition-colors hover:text-gray-300"
                >
                  <Phone className="size-4 shrink-0 text-gray-400" />
                  {CONSULTANT_INFO.phone}
                </a>
              </li>
              {/* Localisation */}
              <li className="inline-flex items-start gap-2.5 text-sm text-gray-400">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gray-400" />
                <span>{CONSULTANT_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* ─── Séparateur ─── */}
      <Separator className="border-gray-500" />

      {/* ─── Barre inférieure ─── */}
      <Container>
        <div className="flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-between">
          {/* Copyright */}
          <p className="text-xs text-gray-400">
            &copy; {currentYear} {CONSULTANT_INFO.name}. Tous droits
            réservés.
          </p>

          {/* Liens légaux */}
          <div className="flex items-center gap-4">
            {legalLinks.map((link, index) => (
              <div key={link.href} className="flex items-center gap-4">
                {index > 0 && (
                  <span className="text-gray-700 select-none">|</span>
                )}
                <Link
                  href={link.href}
                  className="text-xs text-gray-400 transition-colors hover:text-gray-300"
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
