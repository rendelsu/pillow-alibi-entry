import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

// The pillow pleads its own case: one line, first person, grudges included.
const line =
  "I held his head hostage this morning — eight years of drool, punches, and cold-side flips, and he still calls me 'just a pillow.'";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error("entry line outside the 1-160 character gate");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
