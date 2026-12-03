// One Pan, One Perfect Omelette — make.fun entry
// (u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
//
// A deterministic Node program: it writes the recipe below, byte for byte,
// to <MAKEFUN_OUTPUT_DIR>/entry.txt. Standard library only, no network,
// no randomness, no wall clock — every run produces identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One Pan, One Perfect Omelette

Serves 1. Total time: 6 minutes. Pan: 20 cm (8 in) nonstick or well-seasoned carbon steel.

Ingredients
- 3 large eggs, at room temperature
- 1 tablespoon (14 g) cold unsalted butter, plus 1 teaspoon for the pan
- 1 tablespoon (15 ml) whole milk or water (optional, for a softer curd)
- Fine sea salt: a pinch (about 1/8 teaspoon)
- Freshly ground black pepper: a pinch
- 2 tablespoons (about 15 g) finely grated Gruyere or Comte (optional)
- 1 tablespoon finely chopped fresh chives or flat-leaf parsley (optional)
- Flaky salt, to finish

Method
1. Crack the eggs into a bowl. Add the milk, salt, and pepper. Whisk with a fork just until the yolks and whites are fully blended and no streaks remain, about 30 seconds. Do not over-beat; you want a uniform liquid, not foam. Stir in the cheese and herbs if using.
2. Set the pan over medium heat for 60 seconds, then add the teaspoon of butter. When it foams and the foam just starts to subside (about 20 seconds), the pan is ready. It should be hot enough that a drop of egg sizzles gently, not violently.
3. Pour in the eggs. Immediately stir with a rubber spatula in small circles, scraping the bottom and sides, while shaking the pan gently. After about 20 seconds the eggs will start to thicken into soft, small curds.
4. When the eggs are about 80% set — still glossy and slightly runny on top, about 45-60 seconds in — stop stirring. Smooth the surface, reduce the heat to low, and let the bottom set for 15 seconds.
5. Tilt the pan away from you and, with the spatula, fold the far third of the omelette toward the center, then roll it toward you so it lands seam-side down. Add the cold tablespoon of butter to the pan; as it melts, tilt the pan and baste the omelette for 10 seconds. This is what gives the outside its shine.
6. Slide the omelette onto a warm plate, seam down. It should be pale gold outside, custardy and just barely set inside, and hold a neat torpedo shape. Finish with a pinch of flaky salt and the remaining chives. Serve immediately — an omelette waits for no one.

Keys to perfection
- Room-temperature eggs cook evenly; cold eggs seize on contact with the pan.
- The pan is ready when the butter foams and quiets, not when it browns. Brown butter means the pan is too hot and the eggs will turn rubbery.
- Stop stirring while the top is still glossy. The residual heat finishes the center off the heat, so the inside stays creamy instead of dry.
- One pan, one omelette. Doubling the eggs in the same pan is how you get a scramble.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
// Verify the write landed byte-for-byte before exiting.
if (readFileSync(outPath, "utf8") !== RECIPE) {
  throw new Error("entry.txt does not match the recipe");
}
