// Controlli euristici sui contenuti: non bloccano la build, segnalano casi da guardare a mano.
//   node scripts/lint-content.ts          riepilogo
//   node scripts/lint-content.ts --all    elenco completo
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const files = (dir: string) => (readdirSync(dir, { recursive: true }) as string[]).filter((f) => f.endsWith('.json')).map((f) => join(dir, f));

interface Word { id: string; level: string; en: string; ipa: string; pos: string; it: string; examples: { en: string; it: string }[]; notes?: string }
const words: Word[] = files('content/en/vocab').flatMap((f) => read(f).words);
const issues = new Map<string, string[]>();
const flag = (kind: string, text: string) => issues.set(kind, [...(issues.get(kind) ?? []), text]);

// IPA americana: simboli ammessi e segnali di trascrizione britannica.
const allowed = /^[a-zæɑɔəɛɪʊʌɜɚɝŋʃʒθðɡˈˌ.\s()ʔɾ̩-]+$/;
const vowels = /(aɪ|aʊ|ɔɪ|eɪ|oʊ|[æɑɔəɛɪʊʌɜɚɝiue]|[mnl]̩)/g;
for (const w of words) {
  const body = w.ipa.slice(1, -1);
  if (!allowed.test(body)) flag('IPA: simboli insoliti', `${w.id} ${w.ipa}`);
  if (/ɒ|əʊ|ː/.test(body) || /(?<![aɔo])(ɪə|eə|ʊə)(?!r)/.test(body)) flag('IPA: forma britannica', `${w.id} ${w.ipa}`);
  const syllables = (body.match(vowels) ?? []).length;
  if (syllables > 1 && !/ˈ/.test(body)) flag('IPA: manca l’accento', `${w.id} ${w.ipa}`);
}

// L'esempio deve contenere la parola (o una sua forma: tolleranza sulla parte finale).
const stem = (token: string) => (token.length <= 4 ? token : token.slice(0, Math.max(3, token.length - 3)));
for (const w of words) {
  const tokens = w.en.toLowerCase().replace(/\(.*?\)/g, '').split(/[\s/-]+/).filter((t) => t.length > 2 && !['the', 'and', 'someone', "someone's", 'your'].includes(t));
  for (const e of w.examples) {
    const sentence = e.en.toLowerCase();
    if (tokens.length && !tokens.every((t) => sentence.includes(stem(t)))) flag('Esempio senza la parola', `${w.id} «${w.en}» → ${e.en}`);
  }
}

// Stessa parola inglese in più argomenti.
const seen = new Map<string, string>();
for (const w of words) {
  const key = w.en.toLowerCase();
  if (seen.has(key)) flag('Parola in più argomenti', `${w.id} e ${seen.get(key)}`);
  else seen.set(key, w.id);
}

// Frasi: maiuscola iniziale e punteggiatura finale.
const sentences = [
  ...words.flatMap((w) => w.examples.map((e) => [w.id, e.en] as const)),
  ...files('content/en/grammar').flatMap((f) => read(f).examples.map((e: { en: string }) => [read(f).id, e.en] as const)),
];
for (const [id, s] of sentences) {
  if (!/^[A-Z"'“]/.test(s)) flag('Frase senza maiuscola iniziale', `${id}: ${s}`);
  if (!/[.!?"”)]$/.test(s)) flag('Frase senza punto finale', `${id}: ${s}`);
  if (/\s{2,}|\s[,.!?]/.test(s)) flag('Spazi sospetti', `${id}: ${s}`);
}

const all = process.argv.includes('--all');
for (const [kind, list] of issues) {
  console.log(`\n${kind}: ${list.length}`);
  for (const item of all ? list : list.slice(0, 8)) console.log(`  ${item}`);
  if (!all && list.length > 8) console.log('  …');
}
if (!issues.size) console.log('Nessuna segnalazione.');
