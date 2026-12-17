import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

// The pillow takes the stand: a courtroom alibi with a labor grievance.
// One mechanism only — eight unpaid years of night shifts, repaid with
// a single sick day — so the twist lands clean at the end of the line.
const line =
  "Your Honor, I didn't make him late — after eight unpaid years of night shifts, this morning I finally took my first sick day.";

if (line.length < 1 || line.length > 159 || line.includes("\n")) {
  throw new Error("entry line outside the 1-159 character gate");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
