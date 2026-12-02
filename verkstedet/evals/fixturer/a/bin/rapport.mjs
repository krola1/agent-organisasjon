#!/usr/bin/env node
import { lagRapport } from "../src/rapport.mjs";

const [navn, ...tekst] = process.argv.slice(2);
if (!navn) {
  console.error("Bruk: rapport.mjs <navn> <tekst ...>");
  process.exit(1);
}
console.log(lagRapport(navn, tekst.join(" ") + "\n"));
