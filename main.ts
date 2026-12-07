// Mira and the Broken Orrery — make.fun entry
// "Make the best point and click game"
// (best-point-and-click-game-20261206-2000).
//
// The program hands the game in: it copies game/ and screenshots/
// from beside this file to /output and writes /output/dossier.json
// with buildDossier from the kit's vendored library
// (vendor/makefun-game.ts, copied unchanged).
//
// Serve the game locally with `node serve.ts`, then open
// http://localhost:8080. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}

// The scorer's own caps: only text_max_bytes shapes the dossier's
// bytes; the others refuse an entry the scorer would refuse (more
// than 4 screenshots or one over 256 KiB; more than 993 files in
// game/ or 48 MiB of game files in all).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.error("main.ts: wrote dossier.json, game/ and screenshots/ to " + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("main.ts: no dossier.json written for " + out + ": " + err.message);
    console.error("main.ts: fix the file or cap it names, then run again.");
    process.exitCode = 1;
  } else {
    throw err;
  }
}
