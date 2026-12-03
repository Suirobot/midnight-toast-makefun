// The Midnight Toast Recipe Contest — entrypoint.
// Writes one beginner-friendly toast recipe (at most 600 characters)
// to /output/entry.txt.
// Competition: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// (make.fun, account @bangjacky). The recipe is assembled from parts
// below, so the header, the ingredient list and the steps stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The recipe, section by section: a title, the ingredient lines,
// then the numbered steps. Keeping the sections named (instead of
// one flat list) makes it obvious where a new ingredient or step
// belongs, and the assembly below flattens them back into the
// single ordered list that gets written out.
const TITLE = "MISO-HONEY MIDNIGHT TOAST";

const INGREDIENTS = [
  "1 thick slice white bread (about 2 cm)",
  "4 ingredients: 1 Tbsp soft salted butter, 1 tsp white miso, 2 tsp honey, 1/4 tsp chili flakes.",
];

const STEPS = [
  "1. Mash butter, miso and 1 tsp honey into a smooth salty-sweet paste.",
  "2. Spread edge to edge on the bread - bare corners scorch plain.",
  "3. Toast in a dry skillet or toaster 3-4 min until deep golden and bubbling at the edges.",
  "4. Drizzle over the last honey, scatter the chili, rest 30 seconds till glossy. Eat hot: crisp, buttery, sweet-salty, slow warm kick.",
];

// Flatten the sections in reading order: title, ingredients, steps.
const PARTS = [TITLE, ...INGREDIENTS, ...STEPS];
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
