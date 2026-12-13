// Schemi Zod dei contenuti: usati sia dall'app (tipi) sia da scripts/validate.ts.
import { z } from 'zod';

const id = z.string().regex(/^[a-z]{2}(\.[a-z0-9-]+)+$/, 'id non valido (es. en.a2.past-simple)');
const level = z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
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
  /** Voce propria del testo (nome Google TTS, es. en-GB-Neural2-B); se manca, quella del corso. */
  voice: z.string().regex(/^[a-z]{2}-[A-Z]{2}-[A-Za-z0-9]+-[A-Z]+$/, 'nome di voce non valido').optional(),
  /** Solo per gli estratti originali (Letteratura): opera, anno di pubblicazione, punto e testo di riferimento. */
  source: z.strictObject({ work: text, year: z.number().int(), where: text, url: z.string().url() }).optional(),
  /** Poesia o teatro in versi: ogni frase è un verso e va mostrata su una riga sua. */
  verse: z.boolean().optional(),
  /** Solo Autori: riassunto e spiegazione di un'opera (nella scheda dell'autore stanno sotto «Le opere»). */
  work: z.boolean().optional(),
  /** `p` apre un nuovo paragrafo. */
  sentences: z.array(z.strictObject({ en: text, it: text, speaker: z.enum(['A', 'B']).optional(), p: z.boolean().optional() })).min(3),
  /** Traduzioni preparate di parole ed espressioni del testo. */
  glossary: z.array(z.strictObject({ en: text, it: text })),
});

/** Argomento riservato ai testi della sezione Autori: non compare nell'elenco del lettore. */
export const AUTHORS_TOPIC = 'authors';

/** Gruppi della sezione Autori, nell'ordine in cui si mostrano. */
export const authorGroups = ['literature', 'philosophy'] as const;

// --- Autori: content/<lingua>/authors/authors.json ---
export const authorSchema = z.strictObject({
  id,
  name: text,
  /** Letteratura o Filosofia. */
  group: z.enum(authorGroups),
  born: z.number().int(),
  died: z.number().int(),
  /** Paese in italiano (es. «Inghilterra»). */
  country: text,
  /** Una riga in italiano: chi è e perché conta. */
  summary: text,
  /** Voce di tutti i suoi testi (deve coincidere con `voice` dei testi). */
  voice: text,
  /** Ritratto di pubblico dominio in public/authors/; manca finché non è scaricato. */
  portrait: z.strictObject({ file: text, source: z.string().url(), credit: text }).optional(),
  /** Testi del lettore in ordine: vita, pensiero, opere, poi gli estratti (se l'opera è libera da diritti). */
  texts: z.array(id).min(1),
});
export const authorsSchema = z.strictObject({ authors: z.array(authorSchema).min(1) });

export type Reading = z.infer<typeof readingSchema>;
export type Author = z.infer<typeof authorSchema>;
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
