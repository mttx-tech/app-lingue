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
  tts: z.strictObject({ languageCode: text, voice: text }),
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

export type Course = z.infer<typeof courseSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type Word = z.infer<typeof wordSchema>;
export type VocabFile = z.infer<typeof vocabFileSchema>;
export type Level = z.infer<typeof level>;
export type Placement = z.infer<typeof placementSchema>;
/** Livelli CEFR in ordine crescente. */
export const levels = level.options;
export type Exercise = z.infer<typeof exerciseSchema>;
