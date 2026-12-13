import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Neon Relic Labyrinth entrypoint.
// The whole game lives in index.html beside this file. This runner copies it
// into the grader output directory so the artifact is a single playable page
// that renders full-screen at 1280x720 with the maze visible immediately.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "index.html"), join(outDir, "index.html"));

console.log("Neon Relic Labyrinth written to " + join(outDir, "index.html"));
