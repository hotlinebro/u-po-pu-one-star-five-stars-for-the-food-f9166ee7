// One Star, Five Stars for the Food — make.fun entry.
// Task: one sentence, at most 200 characters, in the voice of an alien
// tourist giving planet Earth a one-star review while still slipping in
// a real compliment about the food.
//
// Judge brief (most important first): on-topic one-star alien review
// with a food compliment; a convincingly alien voice with an outsider's
// bafflement and a grievance worth one star; the complaint and the food
// compliment both land, with a funny turn between them; one sentence,
// every word earning its place; a fresh angle, not generic complaints.
//
// Candidates considered — the winner was picked because its grievance
// is specific and alien (breathing damp air, queuing, sleeping lying
// down) and its food is specific and unexpected (durian: sweetly
// rotten), so the turn from complaint to compliment is the joke itself,
// not a generic "food was great" tacked on at the end.
const CANDIDATES: string[] = [
  // Winner: alien bodily bafflement + durian + calling off an invasion.
  "One star: Earth made me breathe damp air, queue for everything and sleep lying down, but the durian was so sweetly rotten I nearly called off the invasion for a second helping.",
  // Runner-up: rent to sleep + nasi goreng at 2 a.m. — vivid, but the
  // "2 a.m." periods risk reading as extra sentences.
  "One star: Earth charged me rent to sleep, made me queue for sunlight, and still served a late-night nasi goreng so good I forgave the whole planet for one bite.",
  // Satay + defecting for peanut sauce: funny, but "gravity is rude"
  // is a more generic alien complaint than the winner's.
  "One star for Earth, the gravity is rude, the humans never stop talking, but the street satay was so good I considered defecting for the peanut sauce alone.",
  // Ramen + rain: the turn is softer, the food praise less surprising.
  "Earth gets one star: I waited three hours for a sunset, got rained on twice, and then a bowl of ramen rearranged my entire opinion of this damp little planet.",
  // Rendang + citizenship: strong food, weaker alien voice.
  "One star: Earth made me fill in forms to exist, then handed me a rendang so tender I briefly considered applying for citizenship instead of invading.",
];

// The chosen entry: CANDIDATES[0]. 176 characters, one sentence.
const ENTRY: string = CANDIDATES[0];

import { mkdirSync, writeFileSync } from "node:fs";

// Gate self-check: refuse to write anything that would fail the
// sealed gate (UTF-8 text, 1-200 characters, not only whitespace)
// or the task itself (one sentence, one-star alien review of Earth
// that still compliments the food). A single trailing period is the
// only period allowed, so "one sentence" holds literally.
function selfCheck(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if ([...text].length < 1 || [...text].length > 200) {
    throw new Error(`entry is ${[...text].length} characters, must be 1-200`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (!text.toLowerCase().startsWith("one star")) {
    throw new Error("entry must open as a one-star review");
  }
  if (!text.toLowerCase().includes("durian")) {
    throw new Error("entry must name the food it compliments");
  }
}

function main(): void {
  selfCheck(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
  console.log(ENTRY);
}

main();
