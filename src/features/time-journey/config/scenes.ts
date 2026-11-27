import { assetConfig } from "@/config/assets";
import type { Scene } from "../types";

export const scenes: Scene[] = [
  { id: "morning", time: "06:00", label: "Morning", headline: "Early is a style.", description: "Every great moment begins with the first light.", background: assetConfig.environments.morning, backgroundPosition: "center 46%", textColor: "#fff8eb", accentColor: "#f4b783", ambientColor: "#ffc985", overlayOpacity: 0.15, illumination: 0.3, progress: 0 },
  { id: "noon", time: "12:00", label: "Noon", headline: "Precise at noon.", description: "Clarity, balance, and precision at the peak of the day.", background: assetConfig.environments.noon, backgroundPosition: "center 42%", textColor: "#f6fbff", accentColor: "#b8d8ea", ambientColor: "#93c9e5", overlayOpacity: 0.2, illumination: 0.52, progress: 0.33 },
  { id: "evening", time: "18:00", label: "Evening", headline: "Golden, every hour.", description: "As the day softens, time takes on a richer glow.", background: assetConfig.environments.evening, backgroundPosition: "center 48%", textColor: "#fff6e9", accentColor: "#e8a46d", ambientColor: "#e8a06a", overlayOpacity: 0.2, illumination: 0.45, progress: 0.66 },
  { id: "midnight", time: "00:00", label: "Midnight", headline: "Still keeping time.", description: "Through the quiet hours, precision remains timeless.", background: assetConfig.environments.midnight, backgroundPosition: "center 44%", textColor: "#e7efff", accentColor: "#a9bfe7", ambientColor: "#5d76b6", overlayOpacity: 0.32, illumination: 0.18, progress: 1 },
];
