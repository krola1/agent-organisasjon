export function tellOrd(tekst) {
  const antall = new Map();
  for (const ord of tekst.split(/\s+/).filter(Boolean)) {
    antall.set(ord, (antall.get(ord) ?? 0) + 1);
  }
  return antall;
}

export function toppN(antall, n) {
  return [...antall.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n);
}
