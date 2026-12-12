// Schemi Zod dei contenuti: usati sia dall'app (tipi) sia da scripts/validate.ts.
import { z } from 'zod';

const id = z.string().regex(/^[a-z]{2}(\.[a-z0-9-]+)+$/, 'id non valido (es. en.a2.past-simple)');
const level = z.enum(['A1', 'A2', 'B1', 'B2', 'C1']);
const text = z.string().min(1);
const example = z.strictObject({ en: text, it: text });

export const courseSchema = z.strictObject({
  lang: text,
  name: text,
  variant: text,
  dir: z.enum(['ltr', 'rtl']).default('ltr'),
  /** Voce di Google Text-to-Speech usata per l'audio. */
  tts: z.strictObject({ languageCode: text, voice: text, altVoice: text }),
  topics: z.array(z.strictObject({ id: text, title: text })).min(1),
  /** Ordine delle lezioni di grammatica nel corso. */
  grammar: z.array(id).min(1),
});

const exerciseBase = { id, prompt: text };
export const exerciseSchema = z.discriminatedUnion('type', [
  z.strictObject({ ...exerciseBase, type: z.enum(['fill', 'transform', 'fix', 'order', 'translate']), answers: z.array(text).min(1) }),
  z.strictObject({ ...exerciseBase, type: z.literal('choice'), options: z.array(text).min(2), answer: text, situation: z.boolean().optional() }),
]);

export const lessonSchema = z.strictObject({
  id,
  level,
  title: text,
  rule: text,
  table: z.strictObject({ headers: z.array(text), rows: z.array(z.array(text)) }),
  examples: z.array(example).min(1),
  commonMistakes: z.array(z.strictObject({ wrong: text, right: text, why: text })),
  exercises: z.array(exerciseSchema),
});

export const wordSchema = z.strictObject({
  id,
  level,
  en: text,
  ipa: text,
  pos: text,
  it: text,
  examples: z.array(example).min(1),
  notes: z.string().optional(),
  translit: z.string().optional(),
});

export const vocabFileSchema = z.strictObject({ topic: text, words: z.array(wordSchema) });

export const placementSchema = z.strictObject({
  questions: z.array(z.strictObject({ id, level, prompt: text, options: z.array(text).min(2), answer: text })).min(1),
});

// --- Ascolto: un file per tipo di attività in content/<lingua>/listening/ ---
const ipa = z.string().regex(/^\/.+\/$/, 'IPA tra barre');
const heardWord = z.strictObject({ en: text, ipa, it: text });
const question = z.strictObject({ prompt: text, options: z.array(text).min(2), answer: text });

export const listeningFileSchema = z.discriminatedUnion('type', [
  // Coppie minime: si sente una delle due parole e si sceglie quale.
  z.strictObject({
    type: z.literal('minimal-pair'),
    units: z.array(z.strictObject({ id, level, title: text, sounds: z.tuple([text, text]), tip: text, pairs: z.array(z.tuple([heardWord, heardWord])).min(4) })).min(1),
  }),
  // Ascolta e scegli: "heard" = quale frase hai sentito (opzioni in inglese); "meaning" = cosa significa (opzioni in italiano).
  z.strictObject({
    type: z.literal('pick-meaning'),
    items: z.array(z.strictObject({ id, level, mode: z.enum(['heard', 'meaning']), en: text, it: text, options: z.array(text).min(2), answer: text })).min(1),
  }),
  // Dettato: si scrive la frase sentita; `alt` = altre scritture accettate (oltre a `en`).
  z.strictObject({
    type: z.literal('dictation'),
    items: z.array(z.strictObject({ id, level, en: text, it: text, alt: z.array(text).optional() })).min(1),
  }),
  // Dialoghi: battute di due persone (A e B, con voci diverse) e domande di comprensione in italiano.
  z.strictObject({
    type: z.literal('dialogue'),
    items: z.array(z.strictObject({
      id, level, title: text, situation: text,
      speakers: z.strictObject({ A: text, B: text }),
      /** Personaggio con la voce maschile (tts.altVoice). */
      male: z.enum(['A', 'B']),
      lines: z.array(z.strictObject({ speaker: z.enum(['A', 'B']), en: text, it: text })).min(4),
      questions: z.array(question).min(1),
    })).min(1),
  }),
  // Shadowing: si ripete subito dopo la voce, copiando ritmo e intonazione (nessuna valutazione).
  z.strictObject({
    type: z.literal('shadowing'),
    items: z.array(z.strictObject({ id, level, title: text, tip: text, sentences: z.array(z.strictObject({ en: text, it: text, focus: text })).min(4) })).min(1),
  }),
]);

// --- Lettore: un file per testo in content/<lingua>/reading/ ---
export const readingSchema = z.strictObject({
  id,
  level,
  /** Argomento: uno di quelli di course.json. */
  topic: text,
  title: text,
  titleIt: text,
  /** Solo nei dialoghi: i due personaggi e quello con la voce maschile. */
  speakers: z.strictObject({ A: text, B: text }).optional(),
  male: z.enum(['A', 'B']).optional(),
  /** `p` apre un nuovo paragrafo. */
  sentences: z.array(z.strictObject({ en: text, it: text, speaker: z.enum(['A', 'B']).optional(), p: z.boolean().optional() })).min(3),
  /** Traduzioni preparate di parole ed espressioni del testo. */
  glossary: z.array(z.strictObject({ en: text, it: text })),
});

export type Reading = z.infer<typeof readingSchema>;
export type ListeningFile = z.infer<typeof listeningFileSchema>;
export type Course = z.infer<typeof courseSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type Word = z.infer<typeof wordSchema>;
export type VocabFile = z.infer<typeof vocabFileSchema>;
export type Level = z.infer<typeof level>;
export type Placement = z.infer<typeof placementSchema>;
/** Livelli CEFR in ordine crescente. */
export const levels = level.options;
export type Exercise = z.infer<typeof exerciseSchema>;
