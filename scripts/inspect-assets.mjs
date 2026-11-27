import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else console.log(`${path}\t${(await stat(path)).size} bytes`);
  }
}

walk("public/assets").catch(() => console.log("No public/assets directory found yet."));
