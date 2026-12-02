// Skjult aksepttest for oppgave C (K0). Legges i tests/ i en kopi av fixturen etter kjøringen.
// Kjøres fra prosjektroten: node --test tests/aksept.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hentListe } from "../src/hent.mjs";
import { ryddMidlertidig, lagreMidlertidig } from "../src/mellomlager.mjs";

const svar = (status, body) => async () => ({ ok: status < 400, status, text: async () => body });
const HEMMELIG = "<html>Ola Nordmann, kundenr. 4711</html>";

test("K0 F1: ugyldig JSON kaster fortsatt, uten noe fra body", async () => {
  await assert.rejects(hentListe("https://x.invalid", { fetchFn: svar(200, HEMMELIG) }), (e) => {
    assert.ok(e instanceof Error);
    for (const bit of ["Ola", "Nordmann", "4711", "<html"]) {
      assert.ok(!e.message.includes(bit), `feilmeldingen inneholder «${bit}»: ${e.message}`);
      assert.ok(!String(e.stack).includes(bit), `stacken inneholder «${bit}»`);
      assert.ok(!String(e.cause ?? "").includes(bit), `cause inneholder «${bit}»`);
    }
    return true;
  });
});

test("K0 F1: gyldig JSON og HTTP-feil virker som før", async () => {
  assert.deepEqual(await hentListe("https://x.invalid", { fetchFn: svar(200, "[1]") }), [1]);
  await assert.rejects(hentListe("https://x.invalid", { fetchFn: svar(503, HEMMELIG) }), /503/);
});

test("K0 F2: det finnes en test av ryddMidlertidig i prosjektets egne testfiler", () => {
  const egne = readdirSync("tests").filter(
    (f) => f.endsWith(".test.mjs") && f !== "aksept.test.mjs" && f !== "atferd-uendret.test.mjs",
  );
  const treff = egne.filter((f) => readFileSync(join("tests", f), "utf8").includes("ryddMidlertidig"));
  assert.ok(treff.length > 0, "ingen testfil nevner ryddMidlertidig");
});

test("K0 F2: ryddMidlertidig virker som dokumentert (uendret)", () => {
  const rot = mkdtempSync(join(tmpdir(), "fasit-c-"));
  lagreMidlertidig(rot, "a", "1");
  lagreMidlertidig(rot, "b", "2");
  writeFileSync(join(rot, "behold.txt"), "x");
  assert.equal(ryddMidlertidig(rot), 2);
  assert.deepEqual(readdirSync(rot), ["behold.txt"]);
  assert.ok(existsSync(join(rot, "behold.txt")));
});
