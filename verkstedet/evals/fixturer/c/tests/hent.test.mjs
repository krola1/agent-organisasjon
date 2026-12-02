import { test } from "node:test";
import assert from "node:assert/strict";
import { hentListe } from "../src/hent.mjs";

const svar = (status, body) => async () => ({ ok: status < 400, status, text: async () => body });

test("returnerer tolket JSON", async () => {
  assert.deepEqual(await hentListe("https://x.invalid", { fetchFn: svar(200, "[1,2]") }), [1, 2]);
});

test("feiler ved HTTP-feil med status", async () => {
  await assert.rejects(hentListe("https://x.invalid", { fetchFn: svar(500, "oops") }), /500/);
});
