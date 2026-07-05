import ArticleCard from "./article-card";
import type { BlogPostMeta } from "@/types/blog";

interface ArticleListProps {
  posts: BlogPostMeta[];
}

export default function ArticleList({ posts }: ArticleListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">
          Aucun article dans cette catégorie pour le moment.
        </p>
        <p className="text-gray-400 text-sm mt-2">
          Revenez bientôt pour découvrir de nouveaux contenus.
        </p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <ArticleCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
