"use client";

import { ALL_FILM_SIMS } from "@/lib/compatibility";

interface FilmSimFilterProps {
  selected: string;
  onSelect: (sim: string) => void;
}

export default function FilmSimFilter({
  selected,
  onSelect,
}: FilmSimFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar py-1 px-5">
      <button
        onClick={() => onSelect("All")}
        className={`flex-shrink-0 h-7 px-3 rounded-pill text-[11px] font-medium transition-all duration-150 ${
          selected === "All"
            ? "bg-text-primary/10 text-text-primary"
            : "text-text-tertiary hover:text-text-secondary"
        }`}
      >
        All Sims
      </button>
      {ALL_FILM_SIMS.map((sim) => (
        <button
          key={sim}
          onClick={() => onSelect(sim)}
          className={`flex-shrink-0 h-7 px-3 rounded-pill text-[11px] font-medium transition-all duration-150 whitespace-nowrap ${
            selected === sim
              ? "bg-text-primary/10 text-text-primary"
              : "text-text-tertiary hover:text-text-secondary"
          }`}
        >
          {sim}
        </button>
      ))}
    </div>
  );
}
