"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Check, X } from "lucide-react";
import { SENSOR_GENS, getCamerasByGen } from "@/lib/cameras";
import type { SensorGen } from "@/lib/types";

interface CameraSelectorProps {
  onSelect: (model: string, gen: SensorGen) => void;
  onSkip?: () => void;
  onClose?: () => void;
  currentModel?: string | null;
  mode?: "page" | "modal";
}

export default function CameraSelector({
  onSelect,
  onSkip,
  onClose,
  currentModel,
  mode = "page",
}: CameraSelectorProps) {
  const [expandedGen, setExpandedGen] = useState<SensorGen | null>("X-Trans V");

  return (
    <div
      className={
        mode === "modal"
          ? "bg-bg-surface rounded-modal border border-border-default max-w-md w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col"
          : "max-w-md mx-auto w-full"
      }
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4 flex items-start justify-between">
        <div>
          <h2 className="font-display font-extrabold text-xl mb-1">
            {mode === "modal" ? "Change Camera" : "What's your camera?"}
          </h2>
          <p className="text-text-secondary text-xs">
            We'll filter recipes and dim unsupported settings for your model.
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1 text-text-tertiary hover:text-text-primary transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Camera list */}
      <div className="flex-1 overflow-y-auto px-6 pb-4 space-y-2">
        {SENSOR_GENS.map((gen) => {
          const cameras = getCamerasByGen(gen);
          const isExpanded = expandedGen === gen;

          return (
            <div key={gen} className="rounded-card border border-border-default overflow-hidden">
              <button
                onClick={() => setExpandedGen(isExpanded ? null : gen)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-bg-elevated transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-text-primary">
                    {gen}
                  </span>
                  <span className="text-[10px] text-text-tertiary">
                    {cameras.length} models
                  </span>
                </div>
                {isExpanded ? (
                  <ChevronDown size={14} className="text-text-tertiary" />
                ) : (
                  <ChevronRight size={14} className="text-text-tertiary" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-border-default">
                  {cameras.map((camera) => (
                    <button
                      key={camera.model}
                      onClick={() => onSelect(camera.model, camera.sensorGen)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                        currentModel === camera.model
                          ? "bg-accent-dim text-accent"
                          : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                      }`}
                    >
                      <span className="font-medium">
                        {camera.displayName}
                      </span>
                      {currentModel === camera.model && (
                        <Check size={14} className="text-accent" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Skip */}
      {onSkip && (
        <div className="px-6 pb-6 pt-2">
          <button
            onClick={onSkip}
            className="w-full text-center text-xs text-text-tertiary hover:text-text-secondary transition-colors py-2"
          >
            Skip — show all recipes
          </button>
        </div>
      )}
    </div>
  );
}
