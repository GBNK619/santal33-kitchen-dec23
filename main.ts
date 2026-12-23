import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Kitchen Santal — inspired-by sandalwood EdP (not the original formula)

Concentrate 10.00 g; weigh on a 0.01 g scale.
Top: cardamom oil 0.30 g.
Heart: Hedione 1.20 g, alpha-irone (iris) 0.80 g, methyl ionone gamma (violet) 0.70 g.
Base: Javanol 1.80 g, Sandalore/Ebanol 1.40 g, Iso E Super 1.60 g, Ambroxan 0.90 g, Virginia cedarwood 0.70 g, Cedramber 0.40 g, Suederal LT (leather) 0.20 g.

Dilute: 1.50 g concentrate + 8.50 g perfumer's alcohol (190-proof) = 15% EdP. Warm alcohol in lukewarm water so Ambroxan dissolves; never over flame.
Mix base, then heart, cardamom last. Cap, shake 30 seconds, label date/batch. Macerate 3-4 weeks dark, shaking daily in week 1, then rest. If cloudy, chill overnight, coffee-filter, decant to a dark spray bottle.

Safety: obey each supplier's SDS/IFRA limit; weakest wins. Patch-test inner elbow, wait 24 hours, stop if red/itchy. Avoid broken/irritated skin and eyes. Flammable: keep from heat/flames and children; do not ingest. Personal use only.`;

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
}
if (text.includes("\u0000")) {
  throw new Error("entry must be a single plain text");
}
for (const section of ["Top:", "Heart:", "Base:", "Dilute:", "Safety:"]) {
  if (!text.includes(section)) throw new Error(`entry is missing ${section}`);
}
// Concentrate grams must sum to the stated 10.00 g batch.
const grams = [0.3, 1.2, 0.8, 0.7, 1.8, 1.4, 1.6, 0.9, 0.7, 0.4, 0.2];
const total = grams.reduce((sum, g) => sum + g, 0);
if (Math.abs(total - 10) > 0.001) throw new Error(`grams sum to ${total}, not 10`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} characters)`);
