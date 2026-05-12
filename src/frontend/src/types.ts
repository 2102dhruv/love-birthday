export interface MemoryScene {
  id: bigint;
  theme: string;
  displayOrder: bigint;
  caption: string;
  assetKey?: string;
}

export interface FinaleContent {
  loveLetter: string;
  photoKey?: string;
}

export type AppStage = "opening" | "question" | "memories" | "finale" | "admin";

export type MemoryTheme =
  | "flower-garden"
  | "sunset-sky"
  | "scrapbook"
  | "birthday-gift"
  | "lavender-fantasy"
  | "romantic-finale";

export interface ParticleConfig {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
  type: "petal" | "sparkle" | "bokeh" | "heart" | "star";
  rotation: number;
  rotationSpeed: number;
  drift: number;
}
