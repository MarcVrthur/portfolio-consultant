"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/constants";

/**
 * Labels courts pour la navigation (le titre complet reste dans la section).
 * Si le consultant ajoute un 7ème service, il suffit d'ajouter un label ici.
 */
const SHORT_LABELS: Record<string, string> = {
  "audit-financier": "Audit Financier",
  "tenue-comptable": "Tenue Comptable",
  "business-planning": "Business Planning",
  "developpement-commercial": "Dév. Commercial",
  "structuration-financiere": "Structuration Fin.",
  formation: "Formation",
};

export default function ServicesNav() {
  const [activeId, setActiveId] = useState("");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scrollContainerRef = useRef<HTMLUListElement>(null);

  // ─── Scroll spy ───
  useEffect(() => {
    const handleScroll = () => {
      const sections = SERVICES.map((s) => document.getElementById(s.id)).filter(
        Boolean
      ) as HTMLElement[];

      const scrollY = window.scrollY + 120;
      let current = sections[0]?.id ?? "";

      for (const section of sections) {
        if (section.offsetTop <= scrollY) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ─── Détection du dépassement horizontal ───
  const updateScrollState = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  // ─── Scroll horizontal programmatique ───
  function scrollBy(amount: number) {
    scrollContainerRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  // ─── Clic sur un onglet ───
  function handleClick(id: string) {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  return (
    <nav
      className="sticky top-16 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200"
      aria-label="Navigation des services"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative flex items-center">
        {/* ─── Flèche gauche ─── */}
        <button
          onClick={() => scrollBy(-200)}
          className={cn(
            "shrink-0 hidden sm:flex items-center justify-center w-7 h-7 rounded-sm text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all mr-1",
            canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
          aria-label="Faire défiler les services vers la gauche"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* ─── Zone de défilement (scrollbar masquée) ─── */}
        <div className="relative flex-1 overflow-hidden">
          {/* Dégradé gauche */}
          <div
            className={cn(
              "absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white/95 to-transparent z-10 pointer-events-none transition-opacity",
              canScrollLeft ? "opacity-100" : "opacity-0"
            )}
          />

          {/* Dégradé droit */}
          <div
            className={cn(
              "absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/95 to-transparent z-10 pointer-events-none transition-opacity",
              canScrollRight ? "opacity-100" : "opacity-0"
            )}
          />

          <ul
            ref={scrollContainerRef}
            role="tablist"
            className="flex gap-0 overflow-x-auto scrollbar-none"
          >
            {SERVICES.map((service) => {
              const label = SHORT_LABELS[service.id] ?? service.title;
              return (
                <li key={service.id} role="presentation" className="shrink-0">
                  <button
                    role="tab"
                    aria-selected={activeId === service.id}
                    onClick={() => handleClick(service.id)}
                    title={service.title}
                    className={cn(
                      "whitespace-nowrap px-3 sm:px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px",
                      activeId === service.id
                        ? "border-brand-800 text-black"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    )}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ─── Flèche droite ─── */}
        <button
          onClick={() => scrollBy(200)}
          className={cn(
            "shrink-0 hidden sm:flex items-center justify-center w-7 h-7 rounded-sm text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all ml-1",
            canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
          aria-label="Faire défiler les services vers la droite"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
