import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export function tmpMappe() {
  return mkdtempSync(join(tmpdir(), "rapport-test-"));
}
