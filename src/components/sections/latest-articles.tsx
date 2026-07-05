import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/shared/section-heading";
import Container from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import type { BlogPostMeta } from "@/types/blog";

interface LatestArticlesProps {
  articles: BlogPostMeta[];
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* Placeholder articles if no real blog posts exist yet */
const PLACEHOLDER_ARTICLES = [
  {
    slug: "#",
    frontmatter: {
      title: "Les clés d'un audit financier réussi pour votre PME",
      description:
        "Découvrez les étapes essentielles pour préparer votre entreprise à un audit financier.",
      date: "2026-06-15",
      category: "Audit" as const,
      tags: [],
      author: "Jean-Marc Kouassi",
    },
    readingTime: 5,
  },
  {
    slug: "#",
    frontmatter: {
      title: "Business plan : 5 erreurs qui font échouer votre levée de fonds",
      description:
        "Les investisseurs reçoivent des centaines de dossiers. Voici comment faire la différence.",
      date: "2026-05-28",
      category: "Business Development" as const,
      tags: [],
      author: "Jean-Marc Kouassi",
    },
    readingTime: 7,
  },
  {
    slug: "#",
    frontmatter: {
      title: "OHADA : les nouveautés comptables à connaître en 2026",
      description:
        "Le point sur les évolutions récentes du référentiel comptable ouest-africain.",
      date: "2026-04-12",
      category: "Expertise Comptable" as const,
      tags: [],
      author: "Jean-Marc Kouassi",
    },
    readingTime: 4,
  },
];

export default function LatestArticles({ articles }: LatestArticlesProps) {
  const displayArticles =
    articles.length > 0 ? articles.slice(0, 3) : PLACEHOLDER_ARTICLES;

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Blog & Insights"
          title="Derniers articles"
          description="Analyses, conseils pratiques et actualités du monde de l'audit, de la finance et du développement d'entreprise."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {displayArticles.map((article, index) => (
            <article
              key={index}
              className="group border border-gray-200 rounded-sm overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                {/* TODO: remplacer par next/image avec une vraie image */}
                <span className="text-gray-400 text-sm">
                  Image de l&apos;article
                </span>
              </div>

              <div className="p-5">
                {/* Category badge */}
                <Badge
                  variant="outline"
                  className="mb-3 text-xs text-gray-600 border-gray-300 bg-brand-50 rounded-sm"
                >
                  {article.frontmatter.category}
                </Badge>

                {/* Title */}
                <h3 className="text-lg font-heading font-semibold text-black mb-2 group-hover:text-gray-700 transition-colors line-clamp-2">
                  <Link
                    href={
                      article.slug === "#" ? "/blog" : `/blog/${article.slug}`
                    }
                  >
                    {article.frontmatter.title}
                  </Link>
                </h3>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-gray-400 mt-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(article.frontmatter.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readingTime} min
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA to blog */}
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-signature-800 transition-colors"
          >
            Voir tous les articles
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
