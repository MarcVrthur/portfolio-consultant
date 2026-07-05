/* ─── Générateurs de données structurées JSON-LD ─── */
import type { BlogPostMeta } from "@/types/blog";
import type { CaseStudy } from "@/types/case-study";
import { CONSULTANT_INFO } from "./constants";

/**
 * Schéma Person — pour le consultant.
 */
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: CONSULTANT_INFO.name,
    jobTitle: CONSULTANT_INFO.title,
    email: CONSULTANT_INFO.email,
    telephone: CONSULTANT_INFO.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abidjan",
      addressCountry: "CI",
    },
    sameAs: [
      /* TODO: remplacer par les vrais liens réseaux sociaux */
      // "https://www.linkedin.com/in/...",
    ],
  };
}

/**
 * Schéma ProfessionalService — pour la page d'accueil / services.
 */
export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: CONSULTANT_INFO.name,
    description:
      "Consultant indépendant spécialisé en audit financier, expertise comptable et business development.",
    serviceType: [
      "Audit Financier",
      "Expertise Comptable",
      "Business Development",
      "Conseil Stratégique",
    ],
    areaServed: CONSULTANT_INFO.interventionZones.map((zone) => ({
      "@type": "Place",
      name: zone,
    })),
  };
}

/**
 * Schéma Article — pour un article de blog.
 */
export function blogPostSchema(post: BlogPostMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    datePublished: post.frontmatter.date,
    author: {
      "@type": "Person",
      name: post.frontmatter.author,
    },
    timeRequired: `PT${post.readingTime}M`,
  };
}

/**
 * Schéma ItemList — pour la page de réalisations / études de cas.
 */
export function caseStudiesSchema(caseStudies: CaseStudy[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: caseStudies.map((cs, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: cs.title,
        description: cs.context,
      },
    })),
  };
}
