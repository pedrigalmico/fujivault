"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import Header from "@/components/Header";
import MoodFilter from "@/components/MoodFilter";
import FilmSimFilter from "@/components/FilmSimFilter";
import MasonryGrid from "@/components/MasonryGrid";
import CameraSelector from "@/components/CameraSelector";
import { SEED_RECIPES } from "@/data/seed-recipes";
import { isRecipeCompatible } from "@/lib/compatibility";
import { getCameraSensorGen } from "@/lib/cameras";
import type { SensorGen } from "@/lib/types";

export default function HomePage() {
  const [cameraModel, setCameraModel] = useState<string | null>(null);
  const [sensorGen, setSensorGen] = useState<SensorGen | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMood, setSelectedMood] = useState("All");
  const [selectedSim, setSelectedSim] = useState("All");
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("fv_camera");
    if (saved) {
      const { model, gen } = JSON.parse(saved);
      setCameraModel(model);
      setSensorGen(gen);
    } else {
      setShowOnboarding(true);
    }
  }, []);

  const handleCameraSelect = useCallback(
    (model: string, gen: SensorGen) => {
      setCameraModel(model);
      setSensorGen(gen);
      localStorage.setItem("fv_camera", JSON.stringify({ model, gen }));
      setShowCameraModal(false);
      setShowOnboarding(false);
    },
    []
  );

  const handleSkip = useCallback(() => {
    localStorage.setItem("fv_camera", JSON.stringify({ model: null, gen: null }));
    setShowOnboarding(false);
  }, []);

  const filteredRecipes = useMemo(() => {
    let results = SEED_RECIPES.filter((r) => r.status === "published");

    // Camera compatibility filter
    if (sensorGen) {
      results = results.filter((r) =>
        isRecipeCompatible(r.minSensorGen, sensorGen)
      );
    }

    // Mood filter
    if (selectedMood !== "All") {
      results = results.filter((r) => r.moods.includes(selectedMood));
    }

    // Film sim filter
    if (selectedSim !== "All") {
      results = results.filter((r) => r.filmSimulation === selectedSim);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.filmSimulation.toLowerCase().includes(q) ||
          r.moods.some((m) => m.toLowerCase().includes(q))
      );
    }

    return results;
  }, [sensorGen, selectedMood, selectedSim, searchQuery]);

  // Onboarding screen
  if (showOnboarding) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center bg-bg-primary px-5">
        <div className="mb-8 text-center">
          <h1 className="font-display font-extrabold text-3xl mb-2">
            <span className="text-accent">Fuji</span>Vault
          </h1>
          <p className="text-text-secondary text-sm">
            Discover film simulation recipes for your camera
          </p>
        </div>
        <CameraSelector
          onSelect={handleCameraSelect}
          onSkip={handleSkip}
          currentModel={cameraModel}
          mode="page"
        />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-bg-primary">
      <Header
        cameraModel={cameraModel}
        onCameraClick={() => setShowCameraModal(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Filters */}
      <div className="space-y-2 py-3">
        <MoodFilter selected={selectedMood} onSelect={setSelectedMood} />
        <FilmSimFilter selected={selectedSim} onSelect={setSelectedSim} />
      </div>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-5 pb-8">
        <MasonryGrid recipes={filteredRecipes} />
      </main>

      {/* Camera modal */}
      {showCameraModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <CameraSelector
            onSelect={handleCameraSelect}
            onClose={() => setShowCameraModal(false)}
            currentModel={cameraModel}
            mode="modal"
          />
        </div>
      )}
    </div>
  );
}
