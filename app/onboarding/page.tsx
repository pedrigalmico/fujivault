"use client";

import { useRouter } from "next/navigation";
import CameraSelector from "@/components/CameraSelector";
import type { SensorGen } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();

  const handleSelect = (model: string, gen: SensorGen) => {
    localStorage.setItem("fv_camera", JSON.stringify({ model, gen }));
    router.push("/");
  };

  const handleSkip = () => {
    localStorage.setItem(
      "fv_camera",
      JSON.stringify({ model: null, gen: null })
    );
    router.push("/");
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-bg-primary px-5">
      <div className="mb-8 text-center animate-fade-in">
        <h1 className="font-display font-extrabold text-3xl mb-2">
          <span className="text-accent">Fuji</span>Vault
        </h1>
        <p className="text-text-secondary text-sm">
          Discover film simulation recipes for your camera
        </p>
      </div>
      <div className="animate-slide-up w-full">
        <CameraSelector
          onSelect={handleSelect}
          onSkip={handleSkip}
          mode="page"
        />
      </div>
    </div>
  );
}
