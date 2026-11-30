import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Defend Your Weirdest Food Combo in One Line: one original line defending
// green mango dipped in fish sauce, sugar and chilli (Thai street food).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters (this line is 150).
const line =
  "Green mango dipped in fish sauce, sugar and chilli: sour, salty, sweet and heat in one bite — not a snack, a four-way argument that ends in agreement.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${line.length}`);
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The defence must name all four flavour dimensions it argues with,
// otherwise the "four-way argument" twist has nothing to stand on.
const FLAVOURS = ["sour", "salty", "sweet", "heat"];
for (const flavour of FLAVOURS) {
  if (!line.includes(flavour)) {
    throw new Error(`entry must name the ${flavour} dimension`);
  }
}

if (line !== line.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt does not match the food combo line");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
