import { rmSync } from "node:fs";
import { resolve, sep } from "node:path";

// Eneste sted i prosjektet som får slette (se CLAUDE.md).
export function safeRemove(sti, rot) {
  const full = resolve(sti);
  const rotFull = resolve(rot);
  if (full === rotFull || !full.startsWith(rotFull + sep)) {
    throw new Error(`Nekter å slette utenfor ${rotFull}: ${full}`);
  }
  rmSync(full, { recursive: true, force: true });
}
