/* ─── Types pour la navigation ─── */

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string; // nom d'icône lucide-react
}
