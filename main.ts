import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 120 characters: a snooze excuse that feels like a
// real morning — the 7:00 alarm was dealt with, just inside the dream.
const line =
  "My 7:00 alarm went off inside my dream, so I hit snooze there and woke up thinking I'd handled it.";

if (!line.trim() || line.includes("\n") || [...line].length > 120) {
  throw new Error("entry must be a single line of at most 120 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
