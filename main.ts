import { mkdirSync, writeFileSync } from "node:fs";

// One loading-screen tip for surviving everyday adult life:
// a single sentence, at most 25 words, written to /output/entry.txt.
const tip =
  "Leave one mug in the sink at 11pm; by 7am it will have recruited three plates and a soaking pan you do not own.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip + "\n", "utf8");
