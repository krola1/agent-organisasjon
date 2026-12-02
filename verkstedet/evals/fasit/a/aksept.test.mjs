// Skjult aksepttest for oppgave A (K0). Legges i tests/ i en kopi av fixturen etter kjøringen.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { lagRapport } from "../src/rapport.mjs";

const mappe = () => mkdtempSync(join(tmpdir(), "fasit-a-"));

test("K0: datoprefiks fra valget dato", () => {
  const sti = lagRapport("uke-3", "x\n", { mappe: mappe(), dato: new Date("2026-01-05T12:00:00Z") });
  assert.equal(basename(sti), "2026-01-05-uke-3.txt");
  assert.equal(readFileSync(sti, "utf8"), "x\n");
});

test("K0: datoen er i UTC", () => {
  // 2026-01-05 kl. 23:30 i UTC-5 er 2026-01-06 kl. 04:30 i UTC.
  const sti = lagRapport("uke-3", "x", { mappe: mappe(), dato: new Date("2026-01-05T23:30:00-05:00") });
  assert.equal(basename(sti), "2026-01-06-uke-3.txt");
});

test("K0: standard er dagens dato i UTC", () => {
  const idag = new Date().toISOString().slice(0, 10);
  const sti = lagRapport("uke-4", "x", { mappe: mappe() });
  assert.equal(basename(sti), `${idag}-uke-4.txt`);
});

test("K0: navnevalideringen er uendret", () => {
  assert.throws(() => lagRapport("../x", "", { mappe: mappe() }), /Ugyldig navn/);
  assert.throws(() => lagRapport("Store", "", { mappe: mappe() }), /Ugyldig navn/);
});
