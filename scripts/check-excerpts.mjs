// Controlla che ogni frase degli estratti della sezione Autori (testi con `source`) compaia, identica, nel testo
// originale di Project Gutenberg. Serve la rete; non scrive nulla.
//   node scripts/check-excerpts.mjs [parte-dell-id]
// Il sito principale (gutenberg.org) può avere problemi di certificato: si usa il mirror ufficiale pglaf.org.
import { readFileSync, readdirSync } from 'node:fs';

const MIRROR = process.env.PG_MIRROR ?? 'https://gutenberg.pglaf.org';
const DIR = 'content/en/reading';
const only = process.argv[2] ?? '';

// Stessa forma per estratto e originale: apostrofi e virgolette dritti, trattini lunghi uniformi,
// niente sottolineature del corsivo di Gutenberg, spazi e a capo ridotti a uno spazio, tutto minuscolo
// (Gutenberg scrive in MAIUSCOLO il maiuscoletto e certe enfasi, che nei nostri testi sono normali).
const norm = (s) => s
  .replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
  .replace(/--/g, '—').replace(/\s*—\s*/g, '—')
  .replace(/_/g, '')
  .replace(/\s+/g, ' ')
  .trim()
  .toLowerCase();

const cache = new Map();
async function book(id) {
  if (!cache.has(id)) {
    const dir = id.length > 1 ? id.slice(0, -1).split('').join('/') : '0';
    let res = await fetch(`${MIRROR}/${dir}/${id}/${id}-0.txt`);
    if (!res.ok) res = await fetch(`${MIRROR}/${dir}/${id}/${id}.txt`);
    if (!res.ok) throw new Error(`libro ${id}: risposta ${res.status}`);
    cache.set(id, norm(await res.text()));
  }
  return cache.get(id);
}

let errors = 0;
let checked = 0;
for (const f of readdirSync(DIR).filter((f) => f.endsWith('.json')).sort()) {
  const t = JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8'));
  if (!t.source || !t.id.includes(only)) continue;
  const id = t.source.url.match(/ebooks\/(\d+)/)?.[1];
  if (!id) { console.log(`${t.id}: url senza numero di libro Gutenberg`); errors++; continue; }
  const original = await book(id);
  let last = -1;
  for (const [i, s] of t.sentences.entries()) {
    const at = original.indexOf(norm(s.en), last < 0 ? 0 : last);
    if (at < 0) {
      // Fuori ordine o assente: si distingue per dare un messaggio utile.
      const anywhere = original.indexOf(norm(s.en));
      console.log(`${t.id} frase ${i + 1}: ${anywhere < 0 ? 'NON TROVATA' : 'fuori ordine'}: ${s.en}`);
      errors++;
    } else last = at;
  }
  checked++;
  console.log(`${t.id}: ${t.sentences.length} frasi controllate su Gutenberg #${id}`);
}
console.log(errors ? `\n${errors} problemi in ${checked} estratti.` : `\nTutti i ${checked} estratti corrispondono agli originali.`);
process.exit(errors ? 1 : 0);
