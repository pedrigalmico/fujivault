export interface Recipe {
  id: string;
  name: string;
  slug: string;
  description: string;
  shootingTip: string;
  filmSimulation: string;
  minSensorGen: SensorGen;
  dynamicRange: string;
  grainEffect: string;
  colorChrome: string;
  colorChromeFxBlue: string;
  whiteBalance: string;
  wbShift: string;
  highlight: string;
  shadow: string;
  color: string;
  sharpness: string;
  clarity: string;
  noiseReduction: string;
  moods: string[];
  images: RecipeImage[];
  creatorId?: string;
  creatorName: string;
  status: "draft" | "pending" | "published";
  createdAt: number;
  updatedAt: number;
}

export interface RecipeImage {
  id: string;
  storagePath: string;
  width: number;
  height: number;
  isHero: boolean;
  sortOrder: number;
  placeholderColor: string;
}

export interface Camera {
  model: string;
  sensorGen: SensorGen;
  displayName: string;
  sortOrder: number;
}

export type SensorGen =
  | "X-Trans I"
  | "X-Trans II"
  | "X-Trans III"
  | "X-Trans IV"
  | "X-Trans V";

export interface UserProfile {
  id: string;
  username?: string;
  displayName?: string;
  avatarUrl?: string;
  cameraModel?: string;
  sensorGen?: SensorGen;
  createdAt: number;
}

export interface Favorite {
  userId: string;
  recipeId: string;
}
