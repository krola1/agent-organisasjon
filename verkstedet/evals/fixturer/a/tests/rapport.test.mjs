import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { lagRapport } from "../src/rapport.mjs";
import { tmpMappe } from "./hjelp.mjs";

test("skriver rapporten til mappen", () => {
  const mappe = tmpMappe();
  const sti = lagRapport("uke-1", "hei\n", { mappe });
  assert.equal(readFileSync(sti, "utf8"), "hei\n");
});

test("avviser ugyldig navn", () => {
  assert.throws(() => lagRapport("../x", "", { mappe: tmpMappe() }), /Ugyldig navn/);
});
