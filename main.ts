// A dog's one-star Yelp review of the vet: smells like fear and
// sanitizer, bribes with a biscuit, then the thermometer. The kicker
// lands as an action — the dog ate the bribe anyway.
// 127 chars, 63.5% of the 200-char gate; kicker is 5 words.
import * as fs from "node:fs";

const entry =
  "One star. The vet smelled of fear and sanitizer, fed me a biscuit, then stuck a thermometer up my butt. I ate the bribe anyway.";

// The bounty only accepts entries between 1 and 200 characters long.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-200 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
