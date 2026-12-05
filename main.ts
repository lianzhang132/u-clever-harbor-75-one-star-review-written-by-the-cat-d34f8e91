import { mkdirSync, writeFileSync } from "node:fs";

// A house cat's one-star review of its owner's work-from-home setup:
// 19 words, roughly the 20-word cap, 103 characters, under the 130 cap.
// Grievance first, petty revenge as the punchline.
const entry =
  "One star. He steals my sunny spot, types all day, calls it work. I deleted his spreadsheet. No regrets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
