/* ─── Types pour les services proposés ─── */

export interface ServiceData {
  id: string;
  title: string;
  icon: string; // nom d'icône lucide-react
  shortDescription: string;
  fullDescription: string;
  targetAudience: string; // "Pour qui"
  keyPoints: string[]; // checklist rapide (3-4 points clés)
  useCase: string; // exemple concret de cas d'usage
  methodology: MethodologyStep[];
  deliverables: string[];
  ctaText?: string;
}

export interface MethodologyStep {
  step: number;
  title: string;
  description: string;
}
