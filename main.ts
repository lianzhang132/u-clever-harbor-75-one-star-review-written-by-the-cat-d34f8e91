import { mkdirSync, writeFileSync } from "node:fs";

// A house cat's one-star review of its owner's work-from-home setup:
// 19 words, roughly the 20-word cap. Grievance first, punchline last.
const entry =
  "One star. He steals MY sunny spot, types loudly, calls it 'work.' I knocked his coffee over. Worth it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
