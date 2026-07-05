"use client";

import { Button } from "@/components/ui/button";
import { BLOG_CATEGORIES } from "@/lib/constants";

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const categories = ["Toutes", ...BLOG_CATEGORIES];

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <Button
          key={cat}
          variant={activeCategory === cat ? "default" : "outline"}
          size="sm"
          onClick={() => onCategoryChange(cat)}
          className={`rounded-sm text-xs md:text-sm font-medium transition-colors ${
            activeCategory === cat
              ? "bg-brand-800 text-white hover:bg-brand-900"
              : "border-gray-200 text-gray-600 hover:text-gray-700 hover:border-brand-200"
          }`}
        >
          {cat}
        </Button>
      ))}
    </div>
  );
}
