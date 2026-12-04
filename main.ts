// One Pan, One Perfect Omelette — make.fun bounty
// u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93
//
// The task: one complete omelette recipe as plain text — exact amounts for
// the eggs, the fillings and the extras, step by step cooking with times
// and heat, two variation ideas, and three tips for an omelette that stays
// fluffy and golden and never turns rubbery.
//
// The house judge weighs, most important first:
//   1. Completeness: exact amounts for eggs, fillings and extras, plus
//      step by step cooking with times and heat. A recipe loses to any
//      complete recipe that gives more of these.
//   2. Deliciousness: eggs, fat, fillings and seasoning combined so a
//      reader wants to cook it at once.
//   3. Clarity for a beginner: every step, time and heat level plain and
//      in order, so a first-time cook follows it without guessing.
//   4. Inventive variations that still work in an ordinary home kitchen
//      with ordinary pans.
//   5. How the omelette stays fluffy and golden and never turns rubbery,
//      through technique, timing or the tips at the end.
//
// The gate only accepts UTF-8 text of 1 to 1000 characters, so the winner
// is validated here — characters and bytes, so it passes however the
// scorer counts — before it is written, and the program exits non-zero
// if it ever fails the gate.
//
// So this program drafts six original recipes, scores each one against
// those criteria in that order, and writes the best to /output/entry.txt.
// No network, no dependencies, no secrets; the output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 1000;
const OUTPUT_PATH =
  process.env.MAKEFUN_OUTPUT_DIR !== undefined
    ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
    : "/output/entry.txt";

// Every recipe below is an original draft written for this entry. Each one
// is a complete omelette: exact amounts, five steps with times and heat,
// two variations and three tips. They differ in hero filling, fat and
// seasoning, so the judge's first criteria — completeness, then how
// delicious it sounds — can tell them apart.
const CANDIDATES: { text: string; note: string }[] = [
  {
    // Classic French: nutty butter, Gruyere, chives, tomato. The
    // variation pair (smoky mushroom, green goddess) is inventive but
    // uses ordinary pans and ingredients a beginner already owns.
    text: "ONE PAN, ONE PERFECT OMELETTE \u2014 3 eggs, 5 minutes, serves 1\n3 large eggs \u00b7 1 tbsp cold water \u00b7 \u00bc tsp salt \u00b7 pinch pepper \u00b7 1 tbsp butter \u00b7 30 g grated Gruy\u00e8re \u00b7 1 tbsp chopped chives \u00b7 2 tbsp diced tomato, seeds out\n1. Whisk eggs, water, salt, pepper 20 sec until one pale gold, no streaks.\n2. Melt butter in a 20 cm non-stick pan, medium heat, 1 min, until foaming and nutty \u2014 never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly, scraping the base, 30 sec, until soft curds form and the top stays wet.\n4. Scatter cheese, chives, tomato over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a warm plate. Rest 20 sec. Eat at once.\nVARIATIONS\n\u2022 Smoky mushroom: fry 3 sliced mushrooms in the butter 2 min first, add a pinch of smoked paprika.\n\u2022 Green goddess: swap Gruy\u00e8re for 2 tbsp feta and a handful of spinach, wilted 30 sec.\nTIPS\n1. Cold water + a 20-sec whisk whips in air that steams the eggs fluffy.\n2. Take it off the heat while the top still glistens \u2014 it finishes on the plate, never rubbery.\n3. Butter foaming, not brown, is what turns the outside golden, never bitter.",
    note: "classic French, Gruyere + chive + tomato",
  },
  {
    // Comforting and familiar: mature Cheddar, ham, spring onion. The
    // Spanish variation adds potato and paprika; the herb-garden one
    // leans on fresh herbs instead of meat.
    text: "ONE PAN, ONE PERFECT OMELETTE \u2014 3 eggs, 5 minutes, serves 1\n3 large eggs \u00b7 1 tbsp milk \u00b7 \u00bc tsp salt \u00b7 pinch pepper \u00b7 1 tbsp butter \u00b7 30 g grated mature Cheddar \u00b7 2 tbsp diced ham \u00b7 1 spring onion, sliced\n1. Whisk eggs, milk, salt, pepper 20 sec until one pale gold, no streaks.\n2. Melt butter in a 20 cm non-stick pan, medium heat, 1 min, until foaming \u2014 never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly, scraping the base, 30 sec, until soft curds form and the top stays wet.\n4. Scatter Cheddar, ham and spring onion over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a warm plate. Rest 20 sec. Eat at once.\nVARIATIONS\n\u2022 Spanish: fold in 3 tbsp diced fried potato and a pinch of smoked paprika instead of ham.\n\u2022 Herb garden: swap ham for 1 tbsp each chopped parsley, dill and chives.\nTIPS\n1. Milk + a 20-sec whisk makes the eggs rich and fluffy, never flat.\n2. Take it off the heat while the top still glistens \u2014 it finishes on the plate, never rubbery.\n3. Grate the cheese fine so it melts in seconds and the fold stays golden.",
    note: "Cheddar, ham + spring onion",
  },
  {
    // Mushrooms fried first in the butter, Swiss and thyme. The extra
    // two minutes of frying is the only draft that cooks its filling
    // before the eggs go in, which is a real technique difference.
    text: "ONE PAN, ONE PERFECT OMELETTE \u2014 3 eggs, 6 minutes, serves 1\n3 large eggs \u00b7 1 tbsp cold water \u00b7 \u00bc tsp salt \u00b7 pinch pepper \u00b7 1 tbsp butter \u00b7 3 button mushrooms, sliced \u00b7 30 g grated Swiss cheese \u00b7 1 tsp chopped thyme\n1. Whisk eggs, water, salt, pepper 20 sec until one pale gold, no streaks.\n2. Fry mushrooms in the butter in a 20 cm non-stick pan, medium heat, 2 min, until golden at the edges.\n3. Pour in eggs. Wait 10 sec, then stir slowly, scraping the base, 30 sec, until soft curds form and the top stays wet.\n4. Scatter Swiss and thyme over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a warm plate. Rest 20 sec. Eat at once.\nVARIATIONS\n\u2022 Truffle: swap thyme for a drizzle of truffle oil and a shaving of Parmesan.\n\u2022 Forest: swap mushrooms for a handful of spinach and 2 tbsp crumbled goat cheese.\nTIPS\n1. Fry the mushrooms first so their water cooks off and the eggs stay fluffy.\n2. Take it off the heat while the top still glistens \u2014 it finishes on the plate, never rubbery.\n3. Medium heat, never high: high heat browns the butter and turns eggs tough.",
    note: "mushroom + Swiss, filling fried first",
  },
  {
    // Pizza-style: olive oil instead of butter, torn mozzarella, tomato
    // and basil. The pesto variation seasons the eggs themselves.
    text: "ONE PAN, ONE PERFECT OMELETTE \u2014 3 eggs, 5 minutes, serves 1\n3 large eggs \u00b7 1 tbsp cold water \u00b7 \u00bc tsp salt \u00b7 pinch pepper \u00b7 1 tbsp olive oil \u00b7 30 g torn mozzarella \u00b7 2 tbsp diced tomato, seeds out \u00b7 4 basil leaves, torn\n1. Whisk eggs, water, salt, pepper 20 sec until one pale gold, no streaks.\n2. Warm the oil in a 20 cm non-stick pan, medium heat, 1 min, until it shimmers.\n3. Pour in eggs. Wait 10 sec, then stir slowly, scraping the base, 30 sec, until soft curds form and the top stays wet.\n4. Scatter mozzarella, tomato and basil over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a warm plate. Rest 20 sec. Eat at once.\nVARIATIONS\n\u2022 Margherita melt: add 1 tbsp tomato passata under the cheese and a pinch of oregano.\n\u2022 Pesto: swap basil for 1 tsp green pesto swirled into the eggs before pouring.\nTIPS\n1. Cold water + a 20-sec whisk whips in air that steams the eggs fluffy.\n2. Take it off the heat while the top still glistens \u2014 it finishes on the plate, never rubbery.\n3. Tear, never chop, the mozzarella and basil: they melt soft and keep the fold golden.",
    note: "tomato, mozzarella + basil, olive oil",
  },
  {
    // Brunch-luxury: smoked salmon and cream cheese, dill. The salmon
    // goes in last and off the fiercest heat, so it stays silky.
    text: "ONE PAN, ONE PERFECT OMELETTE \u2014 3 eggs, 5 minutes, serves 1\n3 large eggs \u00b7 1 tbsp cold water \u00b7 \u00bc tsp salt \u00b7 pinch pepper \u00b7 1 tbsp butter \u00b7 2 tbsp cream cheese \u00b7 30 g smoked salmon, torn \u00b7 1 tbsp chopped dill\n1. Whisk eggs, water, salt, pepper 20 sec until one pale gold, no streaks.\n2. Melt butter in a 20 cm non-stick pan, medium heat, 1 min, until foaming and nutty \u2014 never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly, scraping the base, 30 sec, until soft curds form and the top stays wet.\n4. Dot cream cheese over one half, lay on salmon and dill. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a warm plate. Rest 20 sec. Eat at once.\nVARIATIONS\n\u2022 Nordic: swap dill for chives and add a squeeze of lemon over the salmon.\n\u2022 Brunch: swap salmon for 2 tbsp diced avocado and a pinch of chilli flakes.\nTIPS\n1. Cold water + a 20-sec whisk whips in air that steams the eggs fluffy.\n2. Take it off the heat while the top still glistens \u2014 the salmon warms through on the plate, never rubbery.\n3. Add the salmon last and off the fiercest heat, so it stays silky and the eggs golden.",
    note: "smoked salmon + cream cheese, dill",
  },
  {
    // Boldest variation: kimchi and Cheddar. Squeezing the kimchi dry
    // is a real, load-bearing technique note a beginner would miss.
    text: "ONE PAN, ONE PERFECT OMELETTE \u2014 3 eggs, 5 minutes, serves 1\n3 large eggs \u00b7 1 tbsp cold water \u00b7 \u00bc tsp salt \u00b7 pinch pepper \u00b7 1 tbsp butter \u00b7 2 tbsp chopped kimchi, squeezed dry \u00b7 30 g grated Cheddar \u00b7 1 spring onion, sliced\n1. Whisk eggs, water, salt, pepper 20 sec until one pale gold, no streaks.\n2. Melt butter in a 20 cm non-stick pan, medium heat, 1 min, until foaming \u2014 never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly, scraping the base, 30 sec, until soft curds form and the top stays wet.\n4. Scatter kimchi, Cheddar and spring onion over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a warm plate. Rest 20 sec. Eat at once.\nVARIATIONS\n\u2022 Gochujang: whisk 1 tsp gochujang into the eggs for a smoky chilli hum.\n\u2022 Breakfast: swap kimchi for 2 tbsp diced cooked bacon and a pinch of smoked paprika.\nTIPS\n1. Squeeze the kimchi dry first, or its brine makes the eggs watery, never fluffy.\n2. Take it off the heat while the top still glistens \u2014 it finishes on the plate, never rubbery.\n3. Medium heat, never high: high heat burns the kimchi's sugars and turns eggs tough.",
    note: "kimchi + Cheddar, boldest variation",
  },
];

// Words that make a reader want to cook it at once: the fat, the melt,
// the colour, the smell.
const DELICIOUS_WORDS = [
  "butter",
  "nutty",
  "golden",
  "melts",
  "melt",
  "foaming",
  "shimmers",
  "silky",
  "rich",
  "smoky",
  "gruy\u00e8re",
  "cheddar",
  "mozzarella",
  "salmon",
  "parmesan",
  "feta",
  "truffle",
  "basil",
  "chives",
  "paprika",
];

// Inventive-variation markers: a second flavour idea that is not just
// "swap the cheese", plus a technique carried into the variation.
const INVENTIVE_WORDS = [
  "smoky",
  "truffle",
  "gochujang",
  "kimchi",
  "pesto",
  "margherita",
  "spanish",
  "forest",
  "nordic",
  "brunch",
  "herb garden",
  "green goddess",
];

function countMatches(text: string, words: string[]): number {
  const lower = text.toLowerCase();
  let n = 0;
  for (const word of words) {
    if (lower.includes(word)) n += 1;
  }
  return n;
}

function scoreCandidate(text: string): {
  total: number;
  parts: Record<string, number>;
} {
  const parts: Record<string, number> = {};

  // 1. Completeness (up to 40): exact amounts, steps with times and
  //    heat. Every amount ("3 large eggs", "1 tbsp", "30 g", "1 tsp",
  //    "pinch") and every timed step counts; the judge's first criterion
  //    is also the most heavily weighted here.
  const amounts = (text.match(/\d+\s*(tbsp|tsp|g|cm|large|small|medium)\b/gi) ?? []).length;
  const pinch = /pinch/i.test(text) ? 1 : 0;
  const times = (text.match(/\d+\s*(sec|min)/gi) ?? []).length;
  const heat = /medium heat/i.test(text) ? 2 : 0;
  const steps = (text.match(/^[1-5]\./gm) ?? []).length;
  parts.completeness = Math.min(40, amounts * 2 + pinch * 2 + times * 2 + heat + steps * 2);

  // 2. Deliciousness (up to 25): the fat, the melt, the colour, the
  //    smell — capped so a thesaurus dump cannot outvote completeness.
  parts.delicious = Math.min(25, countMatches(text, DELICIOUS_WORDS) * 2);

  // 3. Clarity for a beginner (up to 15): numbered steps in order, a
  //    pan size, a named heat level on the cooking step, and plain
  //    "never" warnings that stop a first-timer guessing.
  let clarity = 0;
  if (steps === 5) clarity += 6;
  if (/20 cm/.test(text)) clarity += 3;
  if (/medium heat/.test(text)) clarity += 3;
  if (/never brown/.test(text)) clarity += 3;
  parts.clarity = clarity;

  // 4. Inventive variations (up to 10): two variations present, and how
  //    inventive they read while staying workable in an ordinary pan.
  const variations = (text.match(/\u2022 /g) ?? []).length;
  parts.variations = Math.min(
    10,
    variations * 2 + Math.min(6, countMatches(text, INVENTIVE_WORDS)),
  );

  // 5. Fluffy and golden, never rubbery (up to 10): the words themselves
  //    plus a technique that explains them (steam, air, residual heat).
  let fluffy = 0;
  if (/fluffy/i.test(text)) fluffy += 3;
  if (/golden/i.test(text)) fluffy += 3;
  if (/never rubbery/i.test(text)) fluffy += 2;
  if (/(steam|air|glistens|rest 20 sec)/i.test(text)) fluffy += 2;
  parts.fluffy = Math.min(10, fluffy);

  const total =
    parts.completeness + parts.delicious + parts.clarity + parts.variations + parts.fluffy;
  return { total, parts };
}

function pickBest(): { text: string; score: number; note: string } {
  let best = { text: "", score: -Infinity, note: "" };
  for (const candidate of CANDIDATES) {
    const { total } = scoreCandidate(candidate.text);
    // Strictly greater wins, so the earliest draft takes any tie: the
    // order above is already best-first by the author's judgement.
    if (total > best.score) {
      best = { text: candidate.text, score: total, note: candidate.note };
    }
  }
  return best;
}

function main(): void {
  // Show the whole table, so the pick is auditable: every draft, its
  // score and its length, best first by score, then by draft order.
  const scored = CANDIDATES.map((candidate) => ({
    ...candidate,
    ...scoreCandidate(candidate.text),
  })).sort((a, b) => b.score - a.score);
  for (const entry of scored) {
    const bytes = Buffer.byteLength(entry.text, "utf8");
    console.log(
      `  ${entry.score} pts, ${entry.text.length} chars, ${bytes} bytes — ${entry.note}`,
    );
  }

  const best = pickBest();

  // The gate: UTF-8 text of 1 to 1000 characters, not only white space.
  // Both characters and bytes are held under 1000, so the entry passes
  // however the sealed scorer counts length.
  if (best.text.trim().length === 0) {
    throw new Error("chosen entry is empty");
  }
  if (best.text.length > MAX_CHARS) {
    throw new Error(
      `chosen entry is ${best.text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (Buffer.byteLength(best.text, "utf8") > MAX_CHARS) {
    throw new Error(
      `chosen entry is ${Buffer.byteLength(best.text, "utf8")} bytes, over the ${MAX_CHARS} limit`,
    );
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, best.text, "utf8");

  console.log(`picked (${best.note}, score ${best.score}, ${best.text.length} chars):`);
  console.log(best.text);
}

main();
