// Lettore: divisione in parole, traduzioni preparate ed evidenziazione.
// Usato anche da scripts/generate-audio.ts: l'indice di una parola è lo stesso dei tempi audio.

export interface Gloss { en: string; it: string }

const WORD = /[\p{L}\p{N}]+(?:['’.,:-][\p{L}\p{N}]+)*/gu;

/** Pezzi di una frase: le parole hanno l'indice `word`, spazi e punteggiatura no. */
export function tokenize(sentence: string): { text: string; word?: number }[] {
  const tokens: { text: string; word?: number }[] = [];
  let end = 0;
  let word = 0;
  for (const match of sentence.matchAll(WORD)) {
    if (match.index > end) tokens.push({ text: sentence.slice(end, match.index) });
    tokens.push({ text: match[0], word: word++ });
    end = match.index + match[0].length;
  }
  if (end < sentence.length) tokens.push({ text: sentence.slice(end) });
  return tokens;
}

export const wordsOf = (text: string): string[] => text.match(WORD) ?? [];

/** Forma di confronto: solo le parole, minuscole, con l'apostrofo semplice. */
export const normalize = (text: string): string => wordsOf(text).join(' ').toLowerCase().replaceAll('’', "'");

/** La voce del glossario che corrisponde esattamente al testo (parola o espressione). */
export const findGloss = (glossary: Gloss[], text: string): Gloss | undefined => {
  const wanted = normalize(text);
  return glossary.find((g) => normalize(g.en) === wanted);
};

/** Espressioni del glossario (almeno 2 parole) che nella frase comprendono la parola toccata; prima le più lunghe. */
export function expressionsAt(glossary: Gloss[], sentence: string, word: number): Gloss[] {
  const words = wordsOf(sentence).map(normalize);
  return glossary
    .map((gloss) => ({ gloss, parts: normalize(gloss.en).split(' ') }))
    .filter(({ parts }) => parts.length > 1 && words.some(
      (_, start) => start <= word && word < start + parts.length && parts.every((p, i) => words[start + i] === p),
    ))
    .sort((a, b) => b.parts.length - a.parts.length)
    .map(({ gloss }) => gloss);
}

/** Indice della parola che si sta ascoltando: l'ultima già iniziata (-1 prima della prima). */
export function activeWord(starts: number[], time: number): number {
  let index = -1;
  while (index + 1 < starts.length && starts[index + 1]! <= time) index++;
  return index;
}

/** Testo con un marcatore prima di ogni parola: Google restituisce l'istante in cui la raggiunge. */
export function toSsml(sentence: string): string {
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  const body = tokenize(sentence).map((t) => (t.word === undefined ? '' : `<mark name="${t.word}"/>`) + escape(t.text)).join('');
  return `<speak>${body}</speak>`;
}

/** Frasi raggruppate in paragrafi (o in battute, se cambia chi parla). */
export function toBlocks<T extends { speaker?: string; p?: boolean }>(sentences: T[]): { speaker?: string; items: { sentence: T; index: number }[] }[] {
  const blocks: { speaker?: string; items: { sentence: T; index: number }[] }[] = [];
  sentences.forEach((sentence, index) => {
    const last = blocks.at(-1);
    if (!last || sentence.p || sentence.speaker !== last.speaker) blocks.push({ speaker: sentence.speaker, items: [{ sentence, index }] });
    else last.items.push({ sentence, index });
  });
  return blocks;
}
