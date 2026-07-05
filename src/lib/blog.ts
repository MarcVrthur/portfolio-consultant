/* ─── Helpers pour le blog (lecture MDX, parsing frontmatter) ─── */
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTimeLib from "reading-time";
import type { BlogPost, BlogPostMeta, BlogFrontmatter } from "@/types/blog";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

/**
 * Récupère tous les slugs d'articles de blog disponibles.
 */
export function getAllBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR);
  return files
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => file.replace(/\.mdx?$/, ""));
}

/**
 * Récupère les métadonnées de tous les articles (sans le contenu complet).
 * Trié par date décroissante.
 */
export function getAllBlogPostsMeta(): BlogPostMeta[] {
  const slugs = getAllBlogSlugs();
  const posts = slugs.map((slug) => {
    const post = getBlogPostBySlug(slug);
    if (!post) return null;
    return {
      slug: post.slug,
      frontmatter: post.frontmatter,
      readingTime: post.readingTime,
    };
  });

  return posts
    .filter((p): p is BlogPostMeta => p !== null)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    );
}

/**
 * Récupère un article complet par son slug.
 */
export function getBlogPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);

  const actualPath = fs.existsSync(filePath)
    ? filePath
    : fs.existsSync(mdPath)
    ? mdPath
    : null;

  if (!actualPath) return null;

  const fileContent = fs.readFileSync(actualPath, "utf-8");
  const { data, content } = matter(fileContent);
  const readingTime = Math.ceil(readingTimeLib(content).minutes);

  return {
    slug,
    frontmatter: {
      title: data.title ?? "Sans titre",
      description: data.description ?? "",
      date: data.date ?? new Date().toISOString(),
      author: data.author ?? "Jean-Marc Kouassi",
      category: data.category ?? "Conseil Stratégique",
      tags: data.tags ?? [],
      image: data.image,
      featured: data.featured ?? false,
    },
    content,
    readingTime,
  };
}

/**
 * Récupère les articles filtrés par catégorie.
 */
export function getBlogPostsByCategory(category: string): BlogPostMeta[] {
  const all = getAllBlogPostsMeta();
  if (category === "Toutes") return all;
  return all.filter((post) => post.frontmatter.category === category);
}

/**
 * Récupère les articles similaires (même catégorie, exclut l'article courant).
 */
export function getRelatedPosts(
  slug: string,
  limit: number = 3
): BlogPostMeta[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return [];

  return getAllBlogPostsMeta()
    .filter(
      (post) =>
        post.slug !== slug &&
        post.frontmatter.category === current.frontmatter.category
    )
    .slice(0, limit);
}

/**
 * Récupère les articles les plus récents.
 */
export function getLatestPosts(limit: number = 3): BlogPostMeta[] {
  return getAllBlogPostsMeta().slice(0, limit);
}
