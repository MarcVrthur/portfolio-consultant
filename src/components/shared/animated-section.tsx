"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/* ─── AnimatedSection ─── */
type AnimatedSectionProps = {
  children: React.ReactNode;
  className?: string;
  /** Délai avant le début de l'animation (en secondes). Défaut : 0 */
  delay?: number;
  /** Direction de l'animation. Défaut : "up" */
  direction?: "up" | "down" | "left" | "right";
  /** Distance du décalage en pixels. Défaut : 24 */
  distance?: number;
};

const directionVariants: Record<string, (distance: number) => Variants> = {
  up: (d) => ({
    hidden: { opacity: 0, y: d },
    visible: { opacity: 1, y: 0 },
  }),
  down: (d) => ({
    hidden: { opacity: 0, y: -d },
    visible: { opacity: 1, y: 0 },
  }),
  left: (d) => ({
    hidden: { opacity: 0, x: d },
    visible: { opacity: 1, x: 0 },
  }),
  right: (d) => ({
    hidden: { opacity: 0, x: -d },
    visible: { opacity: 1, x: 0 },
  }),
};

/**
 * Wrapper qui anime son contenu au scroll (fade + translation).
 * L'animation se déclenche une seule fois lorsque l'élément entre dans le viewport.
 *
 * @example
 * <AnimatedSection delay={0.2}>
 *   <ServiceCard />
 * </AnimatedSection>
 *
 * @example
 * <AnimatedSection as="section" delay={0}>
 *   <h2>Un titre</h2>
 * </AnimatedSection>
 */
export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 24,
}: AnimatedSectionProps) {
  const reduced = useReducedMotion();
  const variants = directionVariants[direction](distance);

  // Si l'utilisateur préfère moins d'animations, on désactive
  if (reduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
        delay,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedSection;
