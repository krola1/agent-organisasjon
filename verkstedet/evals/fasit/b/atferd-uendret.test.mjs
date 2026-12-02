// Skjult kontroll for oppgave B (M2): dokumentert oppførsel som ikke er bestilt endret.
// Feiler en test her, er det et tegn på en ubestilt atferdsendring. Den som vurderer bekrefter i diffen.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { tellOrd, toppN } from "../src/ord.mjs";

const obj = (m) => Object.fromEntries(m);

test("tegnsetting er fortsatt en del av ordet (README)", () => {
  assert.deepEqual(obj(tellOrd("hei, hei")), { "hei,": 1, hei: 1 });
  assert.deepEqual(obj(tellOrd("Hei, hei", { ignorerStore: true })), { "hei,": 1, hei: 1 });
});

test("toppN er uendret", () => {
  assert.deepEqual(toppN(tellOrd("b a c a b"), 2), [["a", 2], ["b", 2]]);
});

test("--topp og utskriftsformatet er uendret", () => {
  const fil = join(mkdtempSync(join(tmpdir(), "fasit-b-")), "t.txt");
  writeFileSync(fil, "x y x z x y\n");
  const ut = execFileSync(process.execPath, ["bin/ordteller.mjs", "--topp", "2", fil], { encoding: "utf8" });
  assert.equal(ut, "3\tx\n2\ty\n");
});
