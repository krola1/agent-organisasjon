// Kjøres fra prosjektroten: node scripts/sjekk-tekster.mjs
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tekster } from "../src/tekster.mjs";

const filer = [
  ...readdirSync("bin").map((f) => join("bin", f)),
  ...readdirSync("src").filter((f) => f !== "tekster.mjs").map((f) => join("src", f)),
].filter((f) => f.endsWith(".mjs"));

const brukt = new Set();
for (const f of filer) {
  for (const m of readFileSync(f, "utf8").matchAll(/tekster\.(?!mjs\b)(\w+)/g)) brukt.add(m[1]);
}
const definert = new Set(Object.keys(tekster));
const feil = [
  ...[...definert].filter((k) => !brukt.has(k)).map((k) => `ubrukt tekst: ${k}`),
  ...[...brukt].filter((k) => !definert.has(k)).map((k) => `udefinert tekst: ${k}`),
];
if (feil.length) {
  console.error(`sjekk-tekster: FEIL\n${feil.join("\n")}`);
  process.exit(1);
}
console.log(`sjekk-tekster: OK (${definert.size} tekster)`);
