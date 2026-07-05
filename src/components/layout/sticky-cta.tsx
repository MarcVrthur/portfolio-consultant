"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Barre CTA flottante qui apparaît au scroll et disparaît quand le footer
 * ou la section CTA finale entre dans le viewport.
 *
 * Comportement :
 * - Cachée dans le haut de page (0-30% de scroll)
 * - Apparaît en slide-up après 30% de scroll
 * - Se masque en slide-down dès que le footer est visible
 * - Réapparaît si l'utilisateur remonte au-dessus de 30%
 */
export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // ─── IntersectionObserver sur le footer ───
  useEffect(() => {
    // On cible le footer ET la section CTABanner (classe bg-brand-800 en bas de page)
    const footer = document.querySelector("footer");
    const ctaBanner = document.querySelector("section.bg-brand-800:last-of-type");

    if (!footer) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Dès qu'un des deux éléments cibles entre dans le viewport, on cache
        const anyVisible = entries.some((e) => e.isIntersecting);
        setFooterInView(anyVisible);
      },
      {
        // On déclenche légèrement avant que l'élément soit visible (100px de marge)
        // pour que la transition de sortie soit fluide
        rootMargin: "0px 0px -40px 0px",
        threshold: 0,
      }
    );

    observerRef.current.observe(footer);
    if (ctaBanner) observerRef.current.observe(ctaBanner);

    return () => observerRef.current?.disconnect();
  }, []);

  // ─── Gestion du scroll % ───
  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent =
        (window.scrollY /
          (document.documentElement.scrollHeight - window.innerHeight)) *
        100;
      setVisible(scrollPercent > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // La barre est visible si on a dépassé 30% ET que le footer n'est pas visible
  const shouldShow = visible && !footerInView;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-sm border-t border-gray-200 py-3 px-4 transition-all duration-300 ${
        shouldShow
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
      aria-hidden={!shouldShow}
      // Pas de padding-bottom sur le body, la barre se superpose au contenu
      // mais disparaît avant le footer donc pas de conflit visuel
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
        <p className="text-sm text-gray-600 hidden sm:block">
          Prêt à transformer votre entreprise&nbsp;?
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-sm bg-brand-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-signature-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 ml-auto"
        >
          Échanger sur votre projet
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
