import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { BlogPostMeta } from "@/types/blog";

interface ArticleCardProps {
  post: BlogPostMeta;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticleCard({ post }: ArticleCardProps) {
  return (
    <article className="group border border-gray-200 rounded-sm overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Image placeholder */}
      <div className="h-48 bg-gray-100 flex items-center justify-center shrink-0">
        {/* TODO: remplacer par next/image avec vraie image */}
        <span className="text-gray-400 text-sm">Image article</span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Category */}
        <Badge
          variant="outline"
          className="mb-3 text-xs text-gray-600 border-gray-300 bg-brand-50 rounded-sm w-fit"
        >
          {post.frontmatter.category}
        </Badge>

        {/* Title */}
        <h3 className="text-lg font-heading font-semibold text-black mb-3 group-hover:text-gray-700 transition-colors line-clamp-2">
          <Link href={`/blog/${post.slug}`}>{post.frontmatter.title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
          {post.frontmatter.description}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(post.frontmatter.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime} min
          </span>
        </div>

        {/* Read more */}
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-signature-800 transition-colors mt-3"
        >
          Lire l&apos;article
          <span className="sr-only"> : {post.frontmatter.title}</span>
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
