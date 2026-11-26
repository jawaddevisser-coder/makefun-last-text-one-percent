import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: the last text a dying phone sends at one percent battery.
const LINE =
  "1% left. If I die, delete my photos, keep my playlists, and tell the charger it was never about the cable. It was.";
const MAX_CHARS = 200;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the message must be the dying phone's own last text.
const THEME_WORDS = ["1%", "photos", "playlists", "charger"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line is not the dying phone's last text");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
