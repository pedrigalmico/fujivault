"use client";

import Masonry from "react-masonry-css";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "@/lib/types";

interface MasonryGridProps {
  recipes: Recipe[];
}

const breakpointColumns = {
  default: 3,
  1024: 3,
  768: 2,
  480: 2,
};

export default function MasonryGrid({ recipes }: MasonryGridProps) {
  if (recipes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-5">
        <div className="w-16 h-16 rounded-full bg-bg-elevated flex items-center justify-center mb-4">
          <span className="text-2xl">📷</span>
        </div>
        <p className="text-text-secondary text-sm font-medium mb-1">
          No recipes found
        </p>
        <p className="text-text-tertiary text-xs">
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  return (
    <Masonry
      breakpointCols={breakpointColumns}
      className="masonry-grid"
      columnClassName="masonry-grid_column"
    >
      {recipes.map((recipe, i) => (
        <RecipeCard key={recipe.id} recipe={recipe} index={i} />
      ))}
    </Masonry>
  );
}
