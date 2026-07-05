/* ─── Types pour les études de cas / réalisations ─── */

export type Sector =
  | "Agro-industrie"
  | "PME & Startups"
  | "ONG & Institutions"
  | "Services Financiers"
  | "Énergie & Infrastructures"
  | "Santé"
  | "Technologie";

export interface CaseStudy {
  id: string;
  title: string;
  client: string; // peut être anonymisé : "Groupe agro-industriel, Côte d'Ivoire"
  sector: Sector;
  context: string;
  problem: string;
  intervention: string;
  results: string[]; // résultats chiffrés ou qualitatifs
  year: number;
  featured?: boolean;
}
