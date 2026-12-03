// The Midnight Toast Recipe Contest — entrypoint.
// Writes one beginner-friendly toast recipe (at most 600 characters)
// to /output/entry.txt.
// Competition: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// (make.fun, account @bangjacky). The recipe is assembled from parts
// below, so the header, the ingredient list and the steps stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The recipe, part by part: title, bread and ingredients, then steps.
const PARTS = [
  "MISO-HONEY MIDNIGHT TOAST",
  "1 thick slice white bread",
  "4 ingredients: 1 Tbsp soft salted butter, 1 tsp white miso, 2 tsp honey, 1/4 tsp chili flakes.",
  "1. Mash butter, miso and 1 tsp honey into a smooth salty-sweet paste.",
  "2. Spread edge to edge on the bread - no bare corners.",
  "3. Toast 3-4 min until deep golden, bubbling and caramelised at the edges.",
  "4. Drizzle on the last honey, scatter chili flakes. Eat hot: crisp, buttery, sweet-salty with a slow warm kick.",
];
const LINE = PARTS.join("\n");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 600;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
