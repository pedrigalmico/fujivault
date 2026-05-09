import type { Camera, SensorGen } from "./types";

export const CAMERAS: Camera[] = [
  // X-Trans V
  { model: "X-T5", sensorGen: "X-Trans V", displayName: "X-T5", sortOrder: 1 },
  { model: "X-H2", sensorGen: "X-Trans V", displayName: "X-H2", sortOrder: 2 },
  { model: "X-S20", sensorGen: "X-Trans V", displayName: "X-S20", sortOrder: 3 },
  { model: "X100VI", sensorGen: "X-Trans V", displayName: "X100VI", sortOrder: 4 },
  // X-Trans IV
  { model: "X-T4", sensorGen: "X-Trans IV", displayName: "X-T4", sortOrder: 10 },
  { model: "X-T30 II", sensorGen: "X-Trans IV", displayName: "X-T30 II", sortOrder: 11 },
  { model: "X-T30", sensorGen: "X-Trans IV", displayName: "X-T30", sortOrder: 12 },
  { model: "X-S10", sensorGen: "X-Trans IV", displayName: "X-S10", sortOrder: 13 },
  { model: "X-Pro3", sensorGen: "X-Trans IV", displayName: "X-Pro3", sortOrder: 14 },
  { model: "X-H2S", sensorGen: "X-Trans IV", displayName: "X-H2S", sortOrder: 15 },
  { model: "X100V", sensorGen: "X-Trans IV", displayName: "X100V", sortOrder: 16 },
  { model: "X-E4", sensorGen: "X-Trans IV", displayName: "X-E4", sortOrder: 17 },
  // X-Trans III
  { model: "X-T3", sensorGen: "X-Trans III", displayName: "X-T3", sortOrder: 20 },
  { model: "X-T2", sensorGen: "X-Trans III", displayName: "X-T2", sortOrder: 21 },
  { model: "X-T20", sensorGen: "X-Trans III", displayName: "X-T20", sortOrder: 22 },
  { model: "X-Pro2", sensorGen: "X-Trans III", displayName: "X-Pro2", sortOrder: 23 },
  { model: "X-H1", sensorGen: "X-Trans III", displayName: "X-H1", sortOrder: 24 },
  { model: "X-E3", sensorGen: "X-Trans III", displayName: "X-E3", sortOrder: 25 },
  { model: "X100F", sensorGen: "X-Trans III", displayName: "X100F", sortOrder: 26 },
  // X-Trans II
  { model: "X-T1", sensorGen: "X-Trans II", displayName: "X-T1", sortOrder: 30 },
  { model: "X-T10", sensorGen: "X-Trans II", displayName: "X-T10", sortOrder: 31 },
  { model: "X-E2", sensorGen: "X-Trans II", displayName: "X-E2", sortOrder: 32 },
  { model: "X100T", sensorGen: "X-Trans II", displayName: "X100T", sortOrder: 33 },
  { model: "X-Pro1", sensorGen: "X-Trans II", displayName: "X-Pro1", sortOrder: 34 },
  // X-Trans I
  { model: "X-E1", sensorGen: "X-Trans I", displayName: "X-E1", sortOrder: 40 },
  { model: "X-M1", sensorGen: "X-Trans I", displayName: "X-M1", sortOrder: 41 },
  { model: "X100S", sensorGen: "X-Trans I", displayName: "X100S", sortOrder: 42 },
];

export const SENSOR_GENS: SensorGen[] = [
  "X-Trans V",
  "X-Trans IV",
  "X-Trans III",
  "X-Trans II",
  "X-Trans I",
];

export function getCamerasByGen(gen: SensorGen): Camera[] {
  return CAMERAS.filter((c) => c.sensorGen === gen).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}

export function getCameraSensorGen(model: string): SensorGen | undefined {
  return CAMERAS.find((c) => c.model === model)?.sensorGen;
}
