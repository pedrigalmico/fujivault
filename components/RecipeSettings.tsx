"use client";

import type { Recipe, SensorGen } from "@/lib/types";
import { checkSettingCompatibility } from "@/lib/compatibility";
import { Info } from "lucide-react";
import { useState } from "react";

interface RecipeSettingsProps {
  recipe: Recipe;
  userSensorGen?: SensorGen;
}

const SETTING_LABELS: { key: keyof Recipe; label: string }[] = [
  { key: "filmSimulation", label: "Film Simulation" },
  { key: "dynamicRange", label: "Dynamic Range" },
  { key: "grainEffect", label: "Grain Effect" },
  { key: "colorChrome", label: "Color Chrome" },
  { key: "colorChromeFxBlue", label: "Color Chrome FX Blue" },
  { key: "whiteBalance", label: "White Balance" },
  { key: "wbShift", label: "WB Shift" },
  { key: "highlight", label: "Highlight" },
  { key: "shadow", label: "Shadow" },
  { key: "color", label: "Color" },
  { key: "sharpness", label: "Sharpness" },
  { key: "clarity", label: "Clarity" },
  { key: "noiseReduction", label: "Noise Reduction" },
];

export default function RecipeSettings({
  recipe,
  userSensorGen,
}: RecipeSettingsProps) {
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <div className="bg-white/8 backdrop-blur-2xl border border-white/12 rounded-card overflow-hidden">
      <div className="px-4 py-3 border-b border-white/8">
        <h3 className="font-display font-bold text-sm text-white/90">Recipe Settings</h3>
      </div>
      <div className="divide-y divide-white/6">
        {SETTING_LABELS.map(({ key, label }) => {
          const value = recipe[key] as string;
          const compat = userSensorGen
            ? checkSettingCompatibility(key, userSensorGen)
            : { available: true };

          return (
            <div
              key={key}
              className={`flex items-center justify-between px-4 py-2.5 transition-opacity ${
                !compat.available ? "opacity-35" : ""
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-white/50">{label}</span>
                {!compat.available && (
                  <button
                    onClick={() =>
                      setTooltip(tooltip === key ? null : key)
                    }
                    className="text-text-tertiary hover:text-accent transition-colors"
                  >
                    <Info size={12} />
                  </button>
                )}
              </div>
              <span className="text-xs font-mono font-medium text-white/90">
                {value}
              </span>
              {tooltip === key && compat.reason && (
                <div className="absolute right-4 mt-16 bg-black/70 backdrop-blur-2xl border border-white/12 rounded-button px-3 py-2 text-[11px] text-white/60 max-w-[200px] z-30 shadow-lg">
                  {compat.reason}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
