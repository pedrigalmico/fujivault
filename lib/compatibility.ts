import type { SensorGen } from "./types";

const SENSOR_ORDER: SensorGen[] = [
  "X-Trans I",
  "X-Trans II",
  "X-Trans III",
  "X-Trans IV",
  "X-Trans V",
];

export function sensorIndex(gen: SensorGen): number {
  return SENSOR_ORDER.indexOf(gen);
}

export function isRecipeCompatible(
  recipeMinGen: SensorGen,
  userGen: SensorGen
): boolean {
  return sensorIndex(userGen) >= sensorIndex(recipeMinGen);
}

const FILM_SIM_MIN_GEN: Record<string, SensorGen> = {
  Provia: "X-Trans I",
  Velvia: "X-Trans I",
  Astia: "X-Trans I",
  "Classic Chrome": "X-Trans II",
  "PRO Neg. Hi": "X-Trans I",
  "PRO Neg. Std": "X-Trans I",
  Acros: "X-Trans III",
  "Acros+R": "X-Trans III",
  "Acros+Ye": "X-Trans III",
  "Acros+G": "X-Trans III",
  Eterna: "X-Trans III",
  "Classic Neg": "X-Trans IV",
  "Eterna Bleach Bypass": "X-Trans IV",
  "Nostalgic Neg": "X-Trans V",
  "REALA ACE": "X-Trans V",
  Sepia: "X-Trans I",
};

export function getFilmSimMinGen(filmSim: string): SensorGen {
  return FILM_SIM_MIN_GEN[filmSim] || "X-Trans I";
}

export function isFilmSimAvailable(
  filmSim: string,
  userGen: SensorGen
): boolean {
  const minGen = getFilmSimMinGen(filmSim);
  return sensorIndex(userGen) >= sensorIndex(minGen);
}

interface SettingCompatibility {
  available: boolean;
  reason?: string;
}

export function checkSettingCompatibility(
  setting: string,
  userGen: SensorGen
): SettingCompatibility {
  const gen = sensorIndex(userGen);

  switch (setting) {
    case "clarity":
    case "colorChrome":
    case "colorChromeFxBlue":
      if (gen < sensorIndex("X-Trans IV")) {
        return {
          available: false,
          reason: `Not available on ${userGen} cameras. Requires X-Trans IV or newer.`,
        };
      }
      return { available: true };

    case "grainEffect":
      if (gen < sensorIndex("X-Trans IV")) {
        return {
          available: true,
          reason: "Only Weak/Strong available (no Small/Large size option).",
        };
      }
      return { available: true };

    default:
      return { available: true };
  }
}

export const ALL_FILM_SIMS = Object.keys(FILM_SIM_MIN_GEN);
