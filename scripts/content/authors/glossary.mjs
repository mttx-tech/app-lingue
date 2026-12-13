// Glossario dei testi degli autori nuovi (dal 2026-12-14): invece di ripetere ogni parola in ogni testo,
// ogni autore ha un elenco di parole (WORDS) e c'è un elenco condiviso (words.mjs). Per ogni testo si
// tengono, in quest'ordine, le espressioni del testo, le parole dell'autore e quelle condivise, ma solo
// quelle che compaiono davvero nel testo. Anni e numeri in cifre si traducono da soli.
import SHARED from './words.mjs';

const WORD = /[\p{L}\p{N}]+(?:['’.,:-][\p{L}\p{N}]+)*/gu;
const key = (en) => (en.match(WORD) ?? []).join(' ').toLowerCase().replaceAll('’', "'");
const entries = (glossary) => glossary.split(/[;\n]/).map((s) => s.trim()).filter(Boolean);

export function glossaryOf(body, ...glossaries) {
  const sentences = body.trim().split('\n').filter((l) => l.trim()).map((l) => key(l.replace(/^\s*[AB]:\s*/, '').split('|')[0]));
  const all = ` ${sentences.join(' | ')} `;
  const kept = [];
  const seen = new Set();
  for (const entry of [...glossaries, SHARED].flatMap(entries)) {
    const k = key(entry.split('=')[0]);
    if (!k || seen.has(k) || !all.includes(` ${k} `)) continue;
    seen.add(k);
    kept.push(entry);
  }
  for (const n of new Set(all.match(/(?<= )\d[\d,.]*(?= )/g) ?? [])) if (!seen.has(n)) kept.push(`${n}=${n}`);
  return kept.join('\n');
}

/** Testi di un autore: ogni testo riceve il glossario calcolato dalle sue frasi. */
export const withGlossaries = (words, texts) => texts.map((t) => ({ ...t, glossary: glossaryOf(t.body, t.glossary ?? '', words) }));

/** Testi di approfondimento (cartella more/): vanno subito dopo il testo «works» dell'autore. */
export function withMore(more, texts) {
  const i = texts.findIndex((t) => t.slug === 'works') + 1;
  if (!i) throw new Error('withMore: manca il testo «works»');
  return [...texts.slice(0, i), ...more, ...texts.slice(i)];
}
