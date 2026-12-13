import type { ListeningFile, Reading } from '../schema/content.ts';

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

export interface Clip {
  voice: string;
  text: string;
  /** Servono anche gli istanti delle parole (frasi del lettore). */
  timed?: boolean;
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

/** Testi della sezione Ascolto; nei dialoghi il personaggio maschile usa la seconda voce. */
export function listeningClips(files: ListeningFile[], voice: string, altVoice: string): Clip[] {
  return files.flatMap((file): Clip[] => {
    const main = (text: string): Clip => ({ voice, text });
    switch (file.type) {
      case 'minimal-pair':
        return file.units.flatMap((u) => u.pairs.flatMap((pair) => pair.map((w) => main(w.en))));
      case 'pick-meaning':
      case 'dictation':
        return file.items.map((i) => main(i.en));
      case 'dialogue':
        return file.items.flatMap((d) => d.lines.map((l) => ({ voice: l.speaker === d.male ? altVoice : voice, text: l.en })));
      case 'shadowing':
        return file.items.flatMap((s) => s.sentences.map((x) => main(x.en)));
    }
  });
}

/** Voce di una frase del lettore: nei dialoghi il personaggio maschile usa la seconda voce;
 *  un testo con una voce propria (es. un autore della sezione Autori) usa quella. */
export const readingVoice = (text: Pick<Reading, 'male' | 'voice'>, speaker: string | undefined, voice: string, altVoice: string): string =>
  speaker !== undefined && speaker === text.male ? altVoice : (text.voice ?? voice);

/** Le frasi dei testi del lettore, una clip ciascuna. */
export const readingClips = (texts: Reading[], voice: string, altVoice: string): Clip[] =>
  texts.flatMap((t) => t.sentences.map((s) => ({ voice: readingVoice(t, s.speaker, voice, altVoice), text: s.en, timed: true })));

/** Tutte le clip necessarie, per chiave (nome del file). */
export async function allClips(
  tts: { voice: string; altVoice: string },
  lessons: WithExamples[],
  words: (WithExamples & { en: string })[],
  listening: ListeningFile[],
  reading: Reading[] = [],
): Promise<Map<string, Clip>> {
  const clips: Clip[] = [
    ...collectTexts(lessons, words).map((text) => ({ voice: tts.voice, text })),
    ...listeningClips(listening, tts.voice, tts.altVoice),
    ...readingClips(reading, tts.voice, tts.altVoice),
  ];
  const map = new Map<string, Clip>();
  for (const clip of clips) {
    const key = await audioKey(clip.voice, clip.text);
    const timed = clip.timed || map.get(key)?.timed;
    map.set(key, { voice: clip.voice, text: normalizeText(clip.text), ...(timed && { timed }) });
  }
  return map;
}
