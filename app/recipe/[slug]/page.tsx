"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Heart,
  Share2,
  Copy,
  Check,
  Lightbulb,
  Camera,
} from "lucide-react";
import { SEED_RECIPES } from "@/data/seed-recipes";
import RecipeSettings from "@/components/RecipeSettings";
import SetupGuide from "@/components/SetupGuide";
import type { SensorGen } from "@/lib/types";

export default function RecipeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [cameraModel, setCameraModel] = useState<string | null>(null);
  const [sensorGen, setSensorGen] = useState<SensorGen | undefined>();
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("fv_camera");
    if (saved) {
      const { model, gen } = JSON.parse(saved);
      setCameraModel(model);
      setSensorGen(gen);
    }
    const favs = JSON.parse(localStorage.getItem("fv_favorites") || "[]");
    setLiked(favs.includes(slug));
  }, [slug]);

  const recipe = useMemo(
    () => SEED_RECIPES.find((r) => r.slug === slug),
    [slug]
  );

  const toggleFavorite = useCallback(() => {
    const favs: string[] = JSON.parse(
      localStorage.getItem("fv_favorites") || "[]"
    );
    const next = liked ? favs.filter((f) => f !== slug) : [...favs, slug];
    localStorage.setItem("fv_favorites", JSON.stringify(next));
    setLiked(!liked);
  }, [liked, slug]);

  const copySettings = useCallback(() => {
    if (!recipe) return;
    const text = [
      `${recipe.name}`,
      `Film Simulation: ${recipe.filmSimulation}`,
      `Dynamic Range: ${recipe.dynamicRange}`,
      `Grain Effect: ${recipe.grainEffect}`,
      `Color Chrome: ${recipe.colorChrome}`,
      `Color Chrome FX Blue: ${recipe.colorChromeFxBlue}`,
      `White Balance: ${recipe.whiteBalance}`,
      `WB Shift: ${recipe.wbShift}`,
      `Highlight: ${recipe.highlight}`,
      `Shadow: ${recipe.shadow}`,
      `Color: ${recipe.color}`,
      `Sharpness: ${recipe.sharpness}`,
      `Clarity: ${recipe.clarity}`,
      `Noise Reduction: ${recipe.noiseReduction}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [recipe]);

  if (!recipe) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-bg-primary">
        <p className="text-text-secondary">Recipe not found</p>
      </div>
    );
  }

  const hero = recipe.images.find((img) => img.isHero) || recipe.images[0];
  const imageSrc = `/recipes/${recipe.slug}.png`;

  return (
    <div className="min-h-dvh relative">
      {/* ── Full-bleed hero background ── */}
      <div className="fixed inset-0 z-0 bg-bg-primary">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Subtle gradient for text readability at top/bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      </div>

      {/* ── Floating back button (glass pill) ── */}
      <div className="sticky top-0 z-50 px-4 pt-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-white/90 hover:bg-white/20 transition-all bg-white/12 backdrop-blur-xl border border-white/20"
          >
            <ArrowLeft size={16} />
            <span className="text-xs font-semibold">Back</span>
          </button>
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/12 backdrop-blur-xl border border-white/20">
            <Camera size={12} className="text-accent" />
            <span className="text-[10px] font-mono font-medium text-white/70">
              {recipe.filmSimulation}
            </span>
          </div>
        </div>
      </div>

      {/* ── Content area ── */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 pt-6 pb-12">
        {/* ── Hero section: title + thumbnail inset ── */}
        <div className="mb-6 flex flex-col items-start gap-5">
          {/* Large display title over the background */}
          <div className="max-w-md">
            <h1 className="font-display font-extrabold text-4xl lg:text-5xl text-white leading-[1.1] drop-shadow-lg">
              {recipe.name}
            </h1>
            <p className="text-sm text-white/50 mt-2 drop-shadow">
              by {recipe.creatorName}
            </p>
          </div>

          {/* Mood pills row */}
          <div className="flex flex-wrap gap-1.5">
            {recipe.moods.map((mood) => (
              <span
                key={mood}
                className="text-[10px] font-semibold px-3 py-1 rounded-full text-white/80 bg-white/12 backdrop-blur-xl border border-white/20"
              >
                {mood}
              </span>
            ))}
            <span className="text-[10px] font-mono font-medium px-3 py-1 rounded-full text-accent bg-white/12 backdrop-blur-xl border border-accent/20">
              Requires {recipe.minSensorGen}+
            </span>
          </div>
        </div>

        {/* ── Main glass card ── */}
        <div className="rounded-[24px] p-5 lg:p-7 space-y-5 animate-slide-up bg-white/10 backdrop-blur-3xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
          {/* Inset thumbnail + description row */}
          <div className="flex gap-4">
            {/* Inset image thumbnail */}
            <div
              className="w-28 h-28 lg:w-36 lg:h-36 rounded-card overflow-hidden flex-shrink-0 border border-white/10"
              style={{ backgroundColor: hero?.placeholderColor || "#161616" }}
            >
              <Image
                src={imageSrc}
                alt={recipe.name}
                width={288}
                height={288}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description + actions */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white/60 leading-relaxed line-clamp-3 lg:line-clamp-4">
                {recipe.description}
              </p>

              {/* Action buttons */}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={toggleFavorite}
                  className={`flex items-center gap-1.5 h-8 px-3 rounded-full text-[11px] font-semibold transition-all ${
                    liked
                      ? "bg-red-500/20 text-red-400 border border-red-500/25"
                      : "bg-white/10 backdrop-blur-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/20"
                  }`}
                >
                  <Heart size={12} fill={liked ? "currentColor" : "none"} />
                  {liked ? "Saved" : "Save"}
                </button>
                <button
                  onClick={copySettings}
                  className="flex items-center gap-1.5 h-8 px-3 rounded-full text-[11px] font-semibold bg-white/10 backdrop-blur-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/20 transition-all"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: recipe.name,
                        text: `Check out this Fujifilm recipe: ${recipe.name}`,
                        url: window.location.href,
                      });
                    }
                  }}
                  className="flex items-center gap-1.5 h-8 px-3 rounded-full text-[11px] font-semibold bg-white/10 backdrop-blur-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/20 transition-all"
                >
                  <Share2 size={12} />
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* Shooting tip */}
          {recipe.shootingTip && (
            <div className="rounded-card p-4 flex gap-3 bg-white/8 backdrop-blur-2xl border border-white/12">
              <Lightbulb
                size={16}
                className="text-accent flex-shrink-0 mt-0.5"
              />
              <p className="text-xs text-white/50 leading-relaxed">
                {recipe.shootingTip}
              </p>
            </div>
          )}

          {/* Recipe Settings */}
          <RecipeSettings recipe={recipe} userSensorGen={sensorGen} />

          {/* AI Setup Guide */}
          <SetupGuide recipe={recipe} cameraModel={cameraModel} />
        </div>
      </div>
    </div>
  );
}
