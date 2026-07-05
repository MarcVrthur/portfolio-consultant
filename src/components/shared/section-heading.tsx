"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ─── SectionHeading ─── */
type SectionHeadingProps = {
  /** Petit texte en or au-dessus du titre principal */
  eyebrow?: string;
  /** Titre principal de la section (h2) */
  title: string;
  /** Paragraphe de description optionnel sous le titre */
  description?: string;
  /** Centre le bloc de titre (text-center) au lieu de l'aligner à gauche */
  centered?: boolean;
  /** Classes additionnelles pour le wrapper */
  className?: string;
};

/**
 * Bloc de titre de section réutilisable avec animation d'apparition.
 * Style corporate : eyebrow gris, titre black bold, description grise.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={cn(
        "max-w-3xl",
        centered && "mx-auto text-center",
        className
      )}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-gray-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-black">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed text-gray-600",
            centered && "mx-auto max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
