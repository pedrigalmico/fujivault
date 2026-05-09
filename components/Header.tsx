"use client";

import { Camera, Search, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  cameraModel: string | null;
  onCameraClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({
  cameraModel,
  onCameraClick,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg-primary/80 backdrop-blur-xl border-b border-border-default">
      <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between gap-3">
        {/* Logo */}
        {!searchOpen && (
          <h1 className="font-display font-extrabold text-xl tracking-tight flex-shrink-0">
            <span className="text-accent">Fuji</span>
            <span className="text-text-primary">Vault</span>
          </h1>
        )}

        {/* Search bar */}
        {searchOpen && (
          <div className="flex-1 flex items-center gap-2 animate-scale-in">
            <div className="flex-1 relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search recipes, film sims, moods..."
                autoFocus
                className="w-full h-9 pl-9 pr-3 bg-bg-elevated rounded-[10px] text-sm text-text-primary placeholder:text-text-tertiary border border-border-default focus:border-accent/40 focus:outline-none transition-colors"
              />
            </div>
            <button
              onClick={() => {
                setSearchOpen(false);
                onSearchChange("");
              }}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Right actions */}
        {!searchOpen && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <Search size={18} />
            </button>
            <button
              onClick={onCameraClick}
              className="flex items-center gap-1.5 h-8 px-3 bg-bg-elevated rounded-pill border border-border-default hover:border-border-hover transition-colors text-sm"
            >
              <Camera size={14} className="text-accent" />
              <span className="text-text-secondary text-xs font-medium">
                {cameraModel || "Select Camera"}
              </span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
