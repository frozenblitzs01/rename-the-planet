import { mkdirSync, writeFileSync } from "node:fs";

// Rename a planet, plus the why, in a single line under 200 characters:
// the name has to be earned by the reason, fresh, and tight.
const entry =
  "Mars is now 'Reply All': red, angry, and every message it sends goes to the entire solar system by mistake.";

if (
  [...entry].length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
