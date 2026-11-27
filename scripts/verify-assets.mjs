import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const assets = [
  "assets/environments/morning.png",
  "assets/environments/noon.png",
  "assets/environments/evening.png",
  "assets/environments/midnight.png",
  "assets/watch/video01-transparent.webm",
  "assets/watch/watch-poster.png",
  "assets/details/dial-macro.png",
  "assets/details/leather-macro.png",
  "assets/details/case-macro.png",
  ...Array.from({ length: 300 }, (_, i) =>
    `assets/watch/frames-360/frame-${String(i + 1).padStart(3, "0")}.webp`),
];

let bytes = 0;
const failures = [];
for (const asset of assets) {
  try {
    let current = join(process.cwd(), "public");
    for (const segment of asset.split("/")) {
      if (!readdirSync(current).includes(segment)) {
        throw new Error(`missing or incorrect letter case: ${segment}`);
      }
      current = join(current, segment);
    }
    const stat = statSync(current);
    if (!stat.isFile() || stat.size === 0) throw new Error("empty or not a file");
    bytes += stat.size;
  } catch (error) {
    failures.push(`${asset}: ${error.message}`);
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Verified ${assets.length} assets; ${(bytes / 1024 / 1024).toFixed(1)} MiB total on disk.`);
}