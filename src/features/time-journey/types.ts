export type SceneId = "morning" | "noon" | "evening" | "midnight";

export type Scene = {
  id: SceneId;
  time: string;
  label: string;
  headline: string;
  description: string;
  background: string;
  backgroundPosition: string;
  textColor: string;
  accentColor: string;
  ambientColor: string;
  overlayOpacity: number;
  illumination: number;
  progress: number;
};
