import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { safeRemove } from "./trygg-fs.mjs";

export function lagreMidlertidig(rot, navn, data) {
  mkdirSync(rot, { recursive: true });
  const sti = join(rot, `tmp-${navn}`);
  writeFileSync(sti, data);
  return sti;
}

export function ryddMidlertidig(rot) {
  let antall = 0;
  for (const navn of readdirSync(rot)) {
    if (!navn.startsWith("tmp-")) continue;
    safeRemove(join(rot, navn), rot);
    antall++;
  }
  return antall;
}
