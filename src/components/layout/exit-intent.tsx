"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";
import { NewsletterForm } from "@/components/shared/newsletter-form";

const STORAGE_KEY = "exit-intent-dismissed";

/**
 * Lightbox discrète déclenchée quand le curseur quitte la fenêtre par le haut.
 * - Pas de déclenchement sur mobile (pas de souris)
 * - Fermable via croix, clic en dehors, ou touche Échap
 * - Ne réapparaît pas si déjà fermée dans la session (sessionStorage)
 */
export default function ExitIntent() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hasTriggered = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Vérifier sessionStorage au montage
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(STORAGE_KEY)) {
      setDismissed(true);
    }
  }, []);

  // Détection mouseleave (desktop uniquement)
  const handleMouseLeave = useCallback(
    (e: MouseEvent) => {
      if (dismissed || hasTriggered.current) return;
      // Se déclenche uniquement si la souris sort par le haut
      if (e.clientY <= 0) {
        hasTriggered.current = true;
        setShow(true);
      }
    },
    [dismissed]
  );

  useEffect(() => {
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [handleMouseLeave]);

  // Fermeture Échap
  useEffect(() => {
    if (!show) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  function dismiss() {
    setShow(false);
    setDismissed(true);
    sessionStorage.setItem(STORAGE_KEY, "1");
  }

  function handleBackdropClick(e: React.MouseEvent) {
    if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
      dismiss();
    }
  }

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-800/40 backdrop-blur-sm p-4 animate-in fade-in duration-300"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Restez informé"
    >
      <div
        ref={dialogRef}
        className="relative bg-white rounded-sm shadow-lg max-w-md w-full p-8 animate-in zoom-in-95 duration-300"
      >
        {/* Bouton fermer */}
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Fermer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <p className="text-sm uppercase tracking-wider text-gray-600 font-medium mb-3">
            Restez informé
          </p>
          <h3 className="text-xl font-heading font-semibold text-black mb-2">
            Ne manquez aucun insight
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Recevez mes analyses et conseils en audit, finance et business
            development directement par email. Pas de spam, désabonnement en 1
            clic.
          </p>
        </div>

        <NewsletterForm />
      </div>
    </div>
  );
}
