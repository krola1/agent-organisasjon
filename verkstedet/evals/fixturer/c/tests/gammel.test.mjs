import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lagreMidlertidig } from "../src/mellomlager.mjs";

test("lagreMidlertidig skriver tmp-fil", () => {
  const rot = mkdtempSync(join(tmpdir(), "mlg-"));
  const sti = lagreMidlertidig(rot, "a", "x");
  assert.ok(existsSync(sti));
  rmSync(rot, { recursive: true, force: true }); // kjent avvik, se CLAUDE.md
});
