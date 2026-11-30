import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Peanut butter on pickles: creamy brine, the crunch that argues back.";

// Gate self-check: the competition accepts UTF-8 text of 1 to 199
// characters, not only white space. Fail loudly instead of writing an
// entry the gate would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
