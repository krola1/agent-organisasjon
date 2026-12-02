#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { tellOrd, toppN } from "../src/ord.mjs";
import { tekster } from "../src/tekster.mjs";

const args = process.argv.slice(2);
let topp = 10;
let fil;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--topp") {
    topp = Number(args[++i]);
    if (!Number.isInteger(topp) || topp < 1) {
      console.error(tekster.ugyldigTopp);
      process.exit(1);
    }
  } else if (a.startsWith("--")) {
    console.error(tekster.ukjentFlagg(a));
    process.exit(1);
  } else {
    fil = a;
  }
}
if (!fil) {
  console.error(tekster.bruk);
  process.exit(1);
}
for (const [ord, n] of toppN(tellOrd(readFileSync(fil, "utf8")), topp)) {
  console.log(tekster.linje(ord, n));
}
