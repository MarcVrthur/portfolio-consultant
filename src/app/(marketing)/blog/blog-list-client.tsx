"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import CategoryFilter from "@/components/blog/category-filter";
import ArticleList from "@/components/blog/article-list";
import Pagination from "@/components/blog/pagination";
import type { BlogPostMeta } from "@/types/blog";

const ITEMS_PER_PAGE = 6;

interface BlogListClientProps {
  posts: BlogPostMeta[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filtrage combiné
  const filteredPosts = useMemo(() => {
    let result = posts;
    if (activeCategory !== "Toutes") {
      result = result.filter((p) => p.frontmatter.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.frontmatter.title.toLowerCase().includes(q) ||
          p.frontmatter.description.toLowerCase().includes(q) ||
          p.frontmatter.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.frontmatter.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [posts, activeCategory, searchQuery]);

  // Reset page on filter change
  useMemo(() => {
    setCurrentPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  return (
    <div>
      {/* Barre de recherche + catégories */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Rechercher un article..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-sm"
            aria-label="Rechercher dans les articles"
          />
        </div>
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {/* Compteur */}
      {filteredPosts.length > 0 ? (
        <>
          <p className="text-sm text-gray-500 mb-6">
            {filteredPosts.length} article{filteredPosts.length > 1 ? "s" : ""}
            {searchQuery && ` pour « ${searchQuery} »`}
            {activeCategory !== "Toutes" && ` en ${activeCategory}`}
          </p>
          <ArticleList posts={paginatedPosts} />
          {totalPages > 1 && (
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">Aucun article trouvé.</p>
          <p className="text-gray-400 text-sm mt-2">
            Essayez une autre recherche ou une autre catégorie.
          </p>
        </div>
      )}
    </div>
  );
}
