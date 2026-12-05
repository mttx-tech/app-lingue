// Audio: nome del file (hash SHA-1 di voce + testo) ed elenco dei testi da sintetizzare.
// Usato sia dallo script scripts/generate-audio.ts sia dall'app (stesso calcolo, nessuna deriva).

/** Spazi normalizzati: due testi che differiscono solo per gli spazi condividono lo stesso mp3. */
export const normalizeText = (text: string): string => text.trim().replace(/\s+/g, ' ');

/** Nome del file mp3 (senza estensione): SHA-1 di «voce, a capo, testo». Si rigenera solo ciò che cambia. */
export async function audioKey(voice: string, text: string): Promise<string> {
  const data = new TextEncoder().encode(`${voice}\n${normalizeText(text)}`);
  const hash = await crypto.subtle.digest('SHA-1', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

interface WithExamples { examples: { en: string }[] }

/** Tutti i testi inglesi che ricevono audio: parole, esempi delle parole ed esempi delle lezioni. */
export function collectTexts(lessons: WithExamples[], words: (WithExamples & { en: string })[]): string[] {
  const texts = new Set<string>();
  for (const lesson of lessons) for (const e of lesson.examples) texts.add(normalizeText(e.en));
  for (const word of words) {
    texts.add(normalizeText(word.en));
    for (const e of word.examples) texts.add(normalizeText(e.en));
  }
  return [...texts].filter(Boolean).sort();
}
