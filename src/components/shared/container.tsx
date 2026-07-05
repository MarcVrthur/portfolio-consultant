import { cn } from "@/lib/utils";

/* ─── Container ─── */
type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "header" | "footer" | "main" | "nav";
};

/**
 * Conteneur à largeur maximale avec padding responsive.
 * Utilisé pour centrer et contraindre la largeur du contenu sur toutes les pages.
 */
export function Container({
  children,
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </Component>
  );
}

export default Container;
