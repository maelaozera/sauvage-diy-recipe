// Sauvage at Home: One DIY Recipe
// Writes one original inspired-by DIY perfume recipe to /output/entry.txt.
// Formula built from the public notes of Dior Sauvage: Calabrian bergamot
// on top; Sichuan pepper, lavender and star anise in the heart; ambroxan
// and vanilla at the base. All amounts are measurable at home.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const recipe = [
  "Sauvage at Home - DIY Eau de Toilette, 30 ml, about 10%",
  "",
  "Concentrate - mix in a 10 ml amber bottle, in this order:",
  "Bergamot (Calabrian) 24 drops; lavender 14 drops; Sichuan pepper",
  "5 drops; star anise 3 drops; ambroxan 10% solution 10 drops;",
  "vanilla 10% solution 7 drops. 20 drops is about 1 ml, so the",
  "concentrate measures about 3 ml. Cap, swirl gently, rest",
  "48 hours in the dark.",
  "",
  "Dilute: pour the concentrate into a 30 ml spray bottle and top",
  "up with perfumer's alcohol (190 proof) to 30 ml; shake for",
  "30 seconds.",
  "",
  "Macerate 2-4 weeks in a cool dark place, shaking every few days.",
  "Chill 24 hours, then filter through a coffee filter if cloudy.",
  "",
  "The build: bright bergamot opens, peppered lavender and sweet",
  "anise shape the heart, ambroxan and vanilla hold a warm base.",
  "",
  "Safety: patch-test 1 drop on your inner arm, wait 24 hours.",
  "Alcohol is flammable - no flames, mix with ventilation. Label",
  "with the date; store upright, away from heat and sunlight;",
  "use within 12 months.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`Wrote entry.txt (${recipe.length + 1} chars incl. trailing newline)`);
