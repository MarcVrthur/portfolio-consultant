/* ─── Types partagés pour les articles de blog ─── */

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  author: string;
  category: BlogCategory;
  tags: string[];
  image?: string;
  readingTime?: number; // calculé automatiquement si absent
  featured?: boolean;
}

export type BlogCategory =
  | "Audit"
  | "Expertise Comptable"
  | "Business Development"
  | "Fiscalité"
  | "Actualité Économique"
  | "Conseil Stratégique";

export interface BlogPost {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string; // HTML ou MDX brut
  readingTime: number;
}

export interface BlogPostMeta {
  slug: string;
  frontmatter: BlogFrontmatter;
  readingTime: number;
}
