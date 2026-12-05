// Uso: node scripts/add-vocab.mjs <argomento> <file.txt>  (livello|parola|ipa|pos|italiano|esempio|traduzione|nota)
import { readFileSync, writeFileSync } from 'node:fs';
const [topic, source] = process.argv.slice(2);
const POS = { n: 'sostantivo', v: 'verbo', a: 'aggettivo', e: 'espressione' };
const file = `content/en/vocab/${topic}.json`;
const data = JSON.parse(readFileSync(file, 'utf8'));
const have = new Set(data.words.map((w) => w.en.toLowerCase()));
const skipped = [];
for (const [i, line] of readFileSync(source, 'utf8').split(/\r?\n/).entries()) {
  if (!line.trim()) continue;
  const [level, en, ipa, pos, it, exEn, exIt, notes] = line.split('|');
  if (!exIt || !POS[pos]) throw new Error(`riga ${i + 1} non valida`);
  if (have.has(en.toLowerCase())) { skipped.push(en); continue; }
  have.add(en.toLowerCase());
  const slug = en.toLowerCase().replace(/'/g, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  data.words.push({ id: `en.${topic}.${slug}`, level, en, ipa, pos: POS[pos], it, examples: [{ en: exEn, it: exIt }], ...(notes && { notes }) });
}
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`${data.words.length} parole in ${topic}; saltate perché già presenti: ${skipped.join(', ') || 'nessuna'}`);
const count = {};
for (const w of data.words) count[w.level] = (count[w.level] ?? 0) + 1;
console.log(count);
