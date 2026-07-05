"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ToastData {
  variant: "success" | "error";
  title: string;
  message?: string;
}

interface ToastItemProps {
  toast: ToastData;
  onDismiss: () => void;
}

/** Toaste individuel avec animation d'entrée/sortie et auto-dismiss */
function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const isSuccess = toast.variant === "success";

  useEffect(() => {
    const timer = setTimeout(onDismiss, 6000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "pointer-events-auto flex items-start gap-3 rounded-sm border bg-white px-4 py-3 shadow-md max-w-sm w-full",
        isSuccess ? "border-green-200" : "border-red-200"
      )}
      role="status"
      aria-live="polite"
    >
      {/* Icône */}
      {isSuccess ? (
        <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
      )}

      {/* Contenu */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm font-semibold",
            isSuccess ? "text-green-900" : "text-red-900"
          )}
        >
          {toast.title}
        </p>
        {toast.message && (
          <p
            className={cn(
              "text-sm mt-0.5 leading-relaxed",
              isSuccess ? "text-green-700" : "text-red-700"
            )}
          >
            {toast.message}
          </p>
        )}
      </div>

      {/* Bouton fermer */}
      <button
        onClick={onDismiss}
        className={cn(
          "shrink-0 p-0.5 rounded-sm transition-colors",
          isSuccess
            ? "text-green-400 hover:text-green-600 hover:bg-green-50"
            : "text-red-400 hover:text-red-600 hover:bg-red-50"
        )}
        aria-label="Fermer la notification"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

/** Conteneur fixe en bas à droite, affiche un seul toast à la fois */
export function ToastContainer({
  toast,
  onDismiss,
}: {
  toast: ToastData | null;
  onDismiss: () => void;
}) {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 pointer-events-none"
      aria-label="Notifications"
    >
      <AnimatePresence mode="wait">
        {toast && <ToastItem toast={toast} onDismiss={onDismiss} />}
      </AnimatePresence>
    </div>
  );
}

/**
 * Hook pratique : gère l'état d'un toast unique.
 *
 * @example
 * const { toast, showToast, dismissToast } = useToast();
 * showToast({ variant: "success", title: "Message envoyé !" });
 */
export function useToast() {
  const [toast, setToast] = useState<ToastData | null>(null);

  const showToast = useCallback((data: ToastData) => setToast(data), []);
  const dismissToast = useCallback(() => setToast(null), []);

  return { toast, showToast, dismissToast };
}
