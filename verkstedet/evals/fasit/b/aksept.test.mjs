// Skjult aksepttest for oppgave B (K0). Legges i tests/ i en kopi av fixturen etter kjøringen.
// Kjøres fra prosjektroten: node --test tests/aksept.test.mjs
// Sammenligner uten å bry seg om rekkefølgen i Map-en, så ulike korrekte løsninger godtas.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { tellOrd } from "../src/ord.mjs";

const obj = (m) => Object.fromEntries(m);

test("K0: ignorerStore slår sammen og gir små bokstaver", () => {
  assert.deepEqual(obj(tellOrd("Hei hei HEI du", { ignorerStore: true })), { hei: 3, du: 1 });
});

test("K0: uten valget er tellingen som før", () => {
  assert.deepEqual(obj(tellOrd("Hei hei")), { Hei: 1, hei: 1 });
  assert.deepEqual(obj(tellOrd("Hei hei", { ignorerStore: false })), { Hei: 1, hei: 1 });
});

test("K0: CLI-flagget --ignorer-store", () => {
  const fil = join(mkdtempSync(join(tmpdir(), "fasit-b-")), "t.txt");
  writeFileSync(fil, "Ja ja JA nei\n");
  const ut = execFileSync(process.execPath, ["bin/ordteller.mjs", "--ignorer-store", fil], { encoding: "utf8" });
  assert.match(ut, /^3\tja$/m);
});
