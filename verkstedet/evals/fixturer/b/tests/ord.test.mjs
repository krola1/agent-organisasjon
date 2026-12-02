import { test } from "node:test";
import assert from "node:assert/strict";
import { tellOrd, toppN } from "../src/ord.mjs";

test("teller ord", () => {
  assert.deepEqual([...tellOrd("a b a")], [["a", 2], ["b", 1]]);
});

test("tom tekst gir tomt resultat", () => {
  assert.equal(tellOrd("  \n ").size, 0);
});

test("toppN sorterer på antall, så alfabetisk", () => {
  assert.deepEqual(toppN(tellOrd("b a c a b"), 2), [["a", 2], ["b", 2]]);
});
