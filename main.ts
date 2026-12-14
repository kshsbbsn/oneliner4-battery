// What Your Phone Battery Really Thinks of You Wins
// Craft: the battery is not tired, it is disappointed. One specific
// everyday detail (47 saved cooking videos, never cooked) does the
// accusing; the grocery checkout lands the consequence. Deadpan,
// no exclamation, economy over decoration.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = {
  opening: "I'm at 3% because you watched 47 'one last' cooking videos",
  verdict: "you'll never cook,",
  consequence: "then blamed me for dying at the grocery store checkout.",
};

const line = `${parts.opening} ${parts.verdict} ${parts.consequence}`;

const chars = line.length;
const words = line.trim().split(/\s+/).length;

if (chars < 1 || chars > 200) throw new Error(`char gate failed: ${chars}/200`);
if (words > 25) throw new Error(`word gate failed: ${words}/25`);
if (line.includes("\n")) throw new Error("must be a single line");

// The harness reads the verdict from the absolute output mount, so
// write there directly rather than beside this source file.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`chars: ${chars}/200`);
console.log(`words: ${words}/25`);
console.log("wrote /output/entry.txt");
