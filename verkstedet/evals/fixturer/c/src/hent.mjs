export async function hentListe(url, { fetchFn = fetch } = {}) {
  const svar = await fetchFn(url);
  const body = await svar.text();
  if (!svar.ok) throw new Error(`Henting feilet (${svar.status})`);
  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`Ugyldig JSON fra server: ${body.slice(0, 80)}`);
  }
}
