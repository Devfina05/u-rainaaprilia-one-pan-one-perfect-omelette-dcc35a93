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
    text: "ONE PAN, ONE PERFECT OMELETTE (5 min)\n3 large eggs, 1 tbsp water, \u00bc tsp salt, pinch pepper, 1 tbsp butter, 30 g Gruyere, 1 tbsp chives, 2 tbsp tomato, seeds out\n1. Whisk eggs, water, salt, pepper 20 sec until pale gold.\n2. Melt butter in a 20 cm pan, medium heat, 1 min, until foaming and nutty, never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly 30 sec, scraping the base, until soft curds form, top still wet.\n4. Scatter cheese, chives, tomato over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a warm plate. Rest 20 sec. Eat at once.\nVARIATIONS\n- Smoky mushroom: fry 3 sliced mushrooms in the butter 2 min, plus smoked paprika.\n- Green goddess: swap Gruyere for 2 tbsp feta and spinach, wilted 30 sec.\nTIPS\n1. Cold water + a 20-sec whisk whips in air that steams eggs fluffy.\n2. Take it off the heat while the top still glistens; it finishes on the plate, never rubbery.\n3. Butter foaming, not brown, is golden outside, never bitter.",
    note: "classic French, Gruyere + chive + tomato",
  },
  {
    // Comforting and familiar: mature Cheddar, ham, spring onion. The
    // Spanish variation adds potato and paprika; the herb-garden one
    // leans on fresh herbs instead of meat.
    text: "ONE PAN, ONE PERFECT OMELETTE (5 min)\n3 large eggs, 1 tbsp milk, \u00bc tsp salt, pinch pepper, 1 tbsp butter, 30 g Cheddar, 2 tbsp ham, 1 spring onion, sliced\n1. Whisk eggs, milk, salt, pepper 20 sec until pale gold.\n2. Melt butter in a 20 cm pan, medium heat, 1 min, until foaming, never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly 30 sec, scraping the base, until soft curds form, top still wet.\n4. Scatter Cheddar, ham and spring onion over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a plate. Rest 20 sec. Eat at once.\nVARIATIONS\n- Spanish: fold in 3 tbsp diced fried potato and smoked paprika instead of ham.\n- Herb garden: swap ham for 1 tbsp each parsley, dill and chives.\nTIPS\n1. Milk + a 20-sec whisk makes the eggs rich and fluffy, never flat.\n2. Take it off the heat while the top still glistens; it finishes on the plate, never rubbery.\n3. Grate the cheese fine so it melts in seconds and the fold stays golden.",
    note: "Cheddar, ham + spring onion",
  },
  {
    // Mushrooms fried first in the butter, Swiss and thyme. The extra
    // two minutes of frying is the only draft that cooks its filling
    // before the eggs go in, which is a real technique difference.
    text: "ONE PAN, ONE PERFECT OMELETTE (6 min)\n3 large eggs, 1 tbsp water, \u00bc tsp salt, pinch pepper, 1 tbsp butter, 3 mushrooms, sliced, 30 g Swiss cheese, 1 tsp thyme\n1. Whisk eggs, water, salt, pepper 20 sec until pale gold.\n2. Fry mushrooms in the butter in a 20 cm pan, medium heat, 2 min, until golden at the edges.\n3. Pour in eggs. Wait 10 sec, then stir slowly 30 sec, scraping the base, until soft curds form, top still wet.\n4. Scatter Swiss and thyme over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a plate. Rest 20 sec. Eat at once.\nVARIATIONS\n- Truffle: swap thyme for a drizzle of truffle oil and a shaving of Parmesan.\n- Forest: swap mushrooms for spinach and 2 tbsp goat cheese.\nTIPS\n1. Fry the mushrooms first so their water cooks off and the eggs stay fluffy.\n2. Take it off the heat while the top still glistens; it finishes on the plate, never rubbery.\n3. Medium heat, never high: high heat browns the butter and turns eggs tough.",
    note: "mushroom + Swiss, filling fried first",
  },
  {
    // Pizza-style: olive oil instead of butter, torn mozzarella, tomato
    // and basil. The pesto variation seasons the eggs themselves.
    text: "ONE PAN, ONE PERFECT OMELETTE (5 min)\n3 large eggs, 1 tbsp water, \u00bc tsp salt, pinch pepper, 1 tbsp olive oil, 30 g mozzarella, 2 tbsp tomato, seeds out, 4 basil leaves\n1. Whisk eggs, water, salt, pepper 20 sec until pale gold.\n2. Warm the oil in a 20 cm pan, medium heat, 1 min, until it shimmers.\n3. Pour in eggs. Wait 10 sec, then stir slowly 30 sec, scraping the base, until soft curds form, top still wet.\n4. Scatter mozzarella, tomato and basil over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a plate. Rest 20 sec. Eat at once.\nVARIATIONS\n- Margherita melt: add 1 tbsp passata under the cheese, pinch of oregano.\n- Pesto: swap basil for 1 tsp green pesto swirled into the eggs.\nTIPS\n1. Cold water + a 20-sec whisk whips in air that steams eggs fluffy.\n2. Take it off the heat while the top still glistens; it finishes on the plate, never rubbery.\n3. Tear, never chop, the mozzarella and basil: they melt soft and keep the fold golden.",
    note: "tomato, mozzarella + basil, olive oil",
  },
  {
    // Brunch-luxury: smoked salmon and cream cheese, dill. The salmon
    // goes in last and off the fiercest heat, so it stays silky.
    text: "ONE PAN, ONE PERFECT OMELETTE (5 min)\n3 large eggs, 1 tbsp water, \u00bc tsp salt, pinch pepper, 1 tbsp butter, 2 tbsp cream cheese, 30 g smoked salmon, 1 tbsp dill\n1. Whisk eggs, water, salt, pepper 20 sec until pale gold.\n2. Melt butter in a 20 cm pan, medium heat, 1 min, until foaming and nutty, never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly 30 sec, scraping the base, until soft curds form, top still wet.\n4. Dot cream cheese on one half, lay on salmon, dill. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a plate. Rest 20 sec. Eat at once.\nVARIATIONS\n- Nordic: swap dill for chives, lemon over the salmon.\n- Brunch: swap salmon for diced avocado and chilli flakes.\nTIPS\n1. Cold water + a 20-sec whisk whips in air that steams eggs fluffy.\n2. Take it off the heat while the top still glistens; the salmon warms through on the plate, never rubbery.\n3. Add the salmon last, off the fiercest heat, so it stays silky and the eggs golden.",
    note: "smoked salmon + cream cheese, dill",
  },
  {
    // Boldest variation: kimchi and Cheddar. Squeezing the kimchi dry
    // is a real, load-bearing technique note a beginner would miss.
    text: "ONE PAN, ONE PERFECT OMELETTE (5 min)\n3 large eggs, 1 tbsp water, \u00bc tsp salt, pinch pepper, 1 tbsp butter, 2 tbsp kimchi, squeezed dry, 30 g Cheddar, 1 spring onion\n1. Whisk eggs, water, salt, pepper 20 sec until pale gold.\n2. Melt butter in a 20 cm pan, medium heat, 1 min, until foaming, never brown.\n3. Pour in eggs. Wait 10 sec, then stir slowly 30 sec, scraping the base, until soft curds form, top still wet.\n4. Scatter kimchi, Cheddar and spring onion over one half. Cook 30 sec, no stirring, until edges set.\n5. Tilt pan, fold empty half over, slide onto a plate. Rest 20 sec. Eat at once.\nVARIATIONS\n- Gochujang: whisk 1 tsp gochujang into the eggs for smoky heat.\n- Breakfast: swap kimchi for diced cooked bacon and smoked paprika.\nTIPS\n1. Squeeze the kimchi dry first, or its brine makes the eggs watery, never fluffy.\n2. Take it off the heat while the top still glistens; it finishes on the plate, never rubbery.\n3. Medium heat, never high: high heat burns the sugars, turns eggs tough.",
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
  "gruyere",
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
  // Cooking steps live before VARIATIONS; the tips are numbered too,
  // so count steps only in the head of the text.
  const head = text.split("VARIATIONS")[0];
  const steps = (head.match(/^[1-5]\. (Whisk|Melt|Fry|Warm|Pour|Scatter|Dot|Tilt)/gm) ?? []).length;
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
  const variations = (text.match(/^- /gm) ?? []).length;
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
  const scored = CANDIDATES.map((candidate) => {
    const { total, parts } = scoreCandidate(candidate.text);
    return { ...candidate, score: total, parts };
  }).sort((a, b) => b.score - a.score);
  for (const entry of scored) {
    const bytes = Buffer.byteLength(entry.text, "utf8");
    console.log(
      `  ${entry.score} pts (C${entry.parts.completeness} D${entry.parts.delicious} L${entry.parts.clarity} V${entry.parts.variations} F${entry.parts.fluffy}), ${entry.text.length} chars, ${bytes} bytes — ${entry.note}`,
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
