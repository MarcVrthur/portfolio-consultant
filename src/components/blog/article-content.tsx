import { MDXRemote } from "next-mdx-remote/rsc";
import type { BlogPost } from "@/types/blog";

interface ArticleContentProps {
  post: BlogPost;
}

/**
 * Composant de rendu MDX pour un article de blog.
 *
 * Note : pour l'instant, le rendu MDX est basique. Lors du passage à un CMS
 * headless (Sanity/Contentful), ce composant pourra être adapté pour recevoir
 * du contenu structuré (blocs Portable Text, Rich Text, etc.) plutôt qu'un
 * fichier MDX brut.
 */

const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-3xl md:text-4xl font-heading font-semibold text-black mt-10 mb-4" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl md:text-3xl font-heading font-semibold text-black mt-8 mb-3" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl md:text-2xl font-heading font-semibold text-black mt-6 mb-2" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-gray-700 leading-relaxed mb-4" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc pl-6 mb-4 space-y-1 text-gray-700" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal pl-6 mb-4 space-y-1 text-gray-700" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-brand-400 pl-4 italic text-gray-600 my-6" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-brand-400 underline hover:text-brand-500" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-gray-900" {...props} />
  ),
  hr: () => <hr className="my-8 border-gray-200" />,
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="rounded-sm my-6 w-full" alt={props.alt ?? ""} {...props} />
  ),
};

export default function ArticleContent({ post }: ArticleContentProps) {
  return (
    <div className="prose max-w-none">
      <MDXRemote source={post.content} components={mdxComponents} />
    </div>
  );
}
