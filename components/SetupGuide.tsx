"use client";

import { useState } from "react";
import { Wand2, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import type { Recipe } from "@/lib/types";

interface SetupGuideProps {
  recipe: Recipe;
  cameraModel: string | null;
}

export default function SetupGuide({ recipe, cameraModel }: SetupGuideProps) {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [guide, setGuide] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!cameraModel) return;
    setLoading(true);
    setError(null);
    setGuide("");
    setExpanded(true);

    try {
      const res = await fetch("/api/setup-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipeId: recipe.id, cameraModel }),
      });

      if (!res.ok) throw new Error("Failed to generate guide");

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error("No stream");

      let fullText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setGuide(fullText);
      }
    } catch {
      setError("Could not generate setup guide. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  if (!cameraModel) {
    return (
      <div className="rounded-card p-4 bg-white/8 backdrop-blur-2xl border border-white/12">
        <div className="flex items-center gap-2 text-white/25">
          <Wand2 size={16} />
          <span className="text-xs">Select a camera to get a personalized setup guide</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-card overflow-hidden bg-white/8 backdrop-blur-2xl border border-white/12">
      <button
        onClick={() => (guide ? setExpanded(!expanded) : handleGenerate())}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          {loading ? (
            <Loader2 size={16} className="text-accent animate-spin" />
          ) : (
            <Wand2 size={16} className="text-accent" />
          )}
          <span className="font-display font-bold text-sm">
            {guide ? "AI Setup Guide" : `Set up on my ${cameraModel}`}
          </span>
        </div>
        {guide &&
          (expanded ? (
            <ChevronUp size={16} className="text-text-tertiary" />
          ) : (
            <ChevronDown size={16} className="text-text-tertiary" />
          ))}
      </button>

      {expanded && (guide || loading) && (
        <div className="px-4 pb-4 border-t border-white/8">
          {error ? (
            <p className="text-red-400 text-xs mt-3">{error}</p>
          ) : (
            <div className="mt-3 text-xs text-white/50 leading-relaxed whitespace-pre-wrap font-mono">
              {guide}
              {loading && (
                <span className="inline-block w-1.5 h-3.5 bg-accent animate-pulse ml-0.5 align-text-bottom" />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
