import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Container from "@/components/shared/container";
import ArticleContent from "@/components/blog/article-content";
import ShareButtons from "@/components/blog/share-buttons";
import RelatedArticles from "@/components/blog/related-articles";
import { getBlogPostBySlug, getRelatedPosts, getAllBlogSlugs } from "@/lib/blog";
import { blogPostSchema } from "@/lib/structured-data";
import JsonLd from "@/components/shared/json-ld";
import Breadcrumb from "@/components/layout/breadcrumb";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article non trouvé" };
  }

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      publishedTime: post.frontmatter.date,
      authors: [post.frontmatter.author],
    },
  };
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, 3);
  const postUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/blog/${slug}`;

  return (
    <>
      <JsonLd data={blogPostSchema({ slug: post.slug, frontmatter: post.frontmatter, readingTime: post.readingTime })} />

      <article>
        {/* Header */}
        <section className="py-16 md:py-24 bg-gray-50/50 border-b border-gray-100">
          <Container>
            <div className="max-w-3xl mx-auto">
              {/* Breadcrumb */}
              <Breadcrumb
                className="mb-6"
                items={[
                  { label: "Accueil", href: "/" },
                  { label: "Blog", href: "/blog" },
                  { label: post.frontmatter.title },
                ]}
              />

              {/* Category + reading time */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <Badge
                  variant="outline"
                  className="text-xs text-gray-600 border-gray-300 bg-brand-50 rounded-sm"
                >
                  {post.frontmatter.category}
                </Badge>
                <span className="text-sm text-gray-400 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime} min de lecture
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-black mb-4 leading-tight">
                {post.frontmatter.title}
              </h1>

              {/* Meta */}
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {post.frontmatter.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {formatDate(post.frontmatter.date)}
                </span>
              </div>
            </div>
          </Container>
        </section>

        {/* Content */}
        <section className="py-12 md:py-16">
          <Container>
            <div className="max-w-3xl mx-auto">
              <ArticleContent post={post} />

              {/* Tags */}
              {post.frontmatter.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {post.frontmatter.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-sm text-xs font-normal bg-gray-100 text-gray-600"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Share */}
              <div className="mt-8">
                <ShareButtons title={post.frontmatter.title} url={postUrl} />
              </div>
            </div>
          </Container>
        </section>

        {/* Related articles */}
        <section className="pb-16 md:pb-24">
          <Container>
            <div className="max-w-3xl mx-auto">
              <RelatedArticles articles={relatedPosts} />
            </div>
          </Container>
        </section>
      </article>
    </>
  );
}
