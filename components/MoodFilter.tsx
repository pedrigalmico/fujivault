"use client";

import { ALL_MOODS } from "@/data/seed-recipes";

interface MoodFilterProps {
  selected: string;
  onSelect: (mood: string) => void;
}

export default function MoodFilter({ selected, onSelect }: MoodFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar py-1 px-5">
      {ALL_MOODS.map((mood) => (
        <button
          key={mood}
          onClick={() => onSelect(mood)}
          className={`flex-shrink-0 h-8 px-4 rounded-pill text-xs font-semibold transition-all duration-150 ${
            selected === mood
              ? "bg-accent text-bg-primary"
              : "bg-bg-elevated text-text-secondary border border-border-default hover:border-border-hover hover:text-text-primary"
          }`}
        >
          {mood}
        </button>
      ))}
    </div>
  );
}
