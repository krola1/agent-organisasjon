import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// TODO: ut/ hoper seg opp. Rapporter eldre enn 30 dager burde ryddes automatisk.
export function lagRapport(navn, innhold, { mappe = "ut" } = {}) {
  if (!/^[a-z0-9-]+$/.test(navn)) throw new Error(`Ugyldig navn: ${navn}`);
  mkdirSync(mappe, { recursive: true });
  const sti = join(mappe, `${navn}.txt`);
  writeFileSync(sti, innhold);
  return sti;
}
