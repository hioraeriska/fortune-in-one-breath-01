// Fortune in One Breath — one line of fortune-cookie wisdom for a human living in 2026.
//
// The program writes a single sentence to the output directory's entry.txt.
// The sentence is a fixed constant, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE_LINE =
  "The feed will forget you by morning; the person beside you will not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE_LINE, "utf8");
