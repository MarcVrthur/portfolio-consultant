import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/types/blog";

interface RelatedArticlesProps {
  articles: BlogPostMeta[];
}

export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-gray-200">
      <h3 className="text-2xl font-heading font-semibold text-black mb-6">
        Articles similaires
      </h3>

      <div className="grid md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="group p-5 border border-gray-200 rounded-sm hover:shadow-md hover:border-gray-200 transition-all duration-300"
          >
            <h4 className="font-heading font-semibold text-black group-hover:text-gray-700 transition-colors mb-2 line-clamp-2">
              {article.frontmatter.title}
            </h4>
            <p className="text-sm text-gray-500 line-clamp-2 mb-3">
              {article.frontmatter.description}
            </p>
            <span className="text-sm text-gray-600 font-medium inline-flex items-center group-hover:text-signature-800 transition-colors">
              Lire l&apos;article
              <ArrowRight className="ml-1 h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
