"use client";

import type { Recipe } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
}

export default function RecipeCard({ recipe, index }: RecipeCardProps) {
  const hero = recipe.images.find((img) => img.isHero) || recipe.images[0];
  const aspectRatio = hero ? hero.width / hero.height : 3 / 4;
  const minHeight = aspectRatio > 1 ? 180 : aspectRatio < 0.7 ? 320 : 240;
  const imageSrc = `/recipes/${recipe.slug}.png`;

  return (
    <Link href={`/recipe/${recipe.slug}`} className="block group">
      <div
        className="relative rounded-card overflow-hidden animate-fade-in"
        style={{
          animationDelay: `${index * 0.06}s`,
          minHeight: `${minHeight}px`,
          backgroundColor: hero?.placeholderColor || "#161616",
        }}
      >
        {/* Recipe photo */}
        <Image
          src={imageSrc}
          alt={recipe.name}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-3.5 z-20">
          {/* Mood badges */}
          <div className="flex flex-wrap gap-1 mb-2">
            {recipe.moods.slice(0, 2).map((mood) => (
              <span
                key={mood}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-pill bg-white/10 backdrop-blur-sm text-white/80"
              >
                {mood}
              </span>
            ))}
          </div>

          {/* Recipe name */}
          <h3 className="font-display font-bold text-sm text-white leading-tight mb-0.5">
            {recipe.name}
          </h3>

          {/* Film sim + creator */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-medium text-accent/90">
              {recipe.filmSimulation}
            </span>
            <span className="text-[10px] text-white/40">
              {recipe.creatorName}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
