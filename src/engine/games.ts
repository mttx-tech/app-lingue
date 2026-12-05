// Motore dei giochi: gradi, costruzione delle domande, punti e promozione.
// I giochi non hanno contenuti propri: pescano da lezioni completate e parole messe nel ripasso.
import type { Exercise, Lesson, Level, Word } from '../schema/content.ts';

export type GradeId = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type ModeId = 'order' | 'match' | 'hunt' | 'translate' | 'situations';

export interface Grade {
  id: GradeId;
  name: string;
  description: string;
  levels: Level[];
  /** true = scelta multipla invece di risposta scritta */
  choices: boolean;
  /** secondi per domanda (o per un giro di abbinamenti) */
  seconds?: number;
  hints: boolean;
  multiplier: number;
}

export const grades: Grade[] = [
  { id: 'beginner', name: 'Principiante', description: 'A1-A2: scelta multipla, senza tempo, con suggerimenti.', levels: ['A1', 'A2'], choices: true, hints: true, multiplier: 1 },
  { id: 'intermediate', name: 'Intermedio', description: 'B1: risposte scritte, senza tempo.', levels: ['B1'], choices: false, hints: false, multiplier: 1.5 },
  { id: 'advanced', name: 'Avanzato', description: 'B2: tempo limitato, frasi lunghe.', levels: ['B2'], choices: false, seconds: 45, hints: false, multiplier: 2 },
  { id: 'expert', name: 'Esperto', description: 'C1: tempo limitato e nessun aiuto.', levels: ['C1'], choices: false, seconds: 45, hints: false, multiplier: 3 },
];

/** Grado del Gioco adatto a un livello CEFR. */
export const gradeForLevel = (level: Level): GradeId => grades.find((g) => g.levels.includes(level))?.id ?? 'beginner';

export const getGradeInfo = (id: GradeId): Grade => grades.find((g) => g.id === id) ?? grades[0]!;

export const modes: { id: ModeId; title: string; needs: string }[] = [
  { id: 'order', title: 'Riordina la frase', needs: 'completa una lezione o aggiungi parole al ripasso' },
  { id: 'match', title: 'Abbinamenti a tempo', needs: 'aggiungi almeno 3 parole al ripasso' },
  { id: 'hunt', title: 'Caccia all’errore', needs: 'completa una lezione di grammatica' },
  { id: 'translate', title: 'Traduci la frase', needs: 'completa una lezione o aggiungi parole al ripasso' },
  { id: 'situations', title: 'Situazioni', needs: 'completa una lezione di grammatica' },
];

export interface Question {
  key: string;
  level: Level;
  kind: 'choice' | 'write' | 'tiles';
  instruction: string;
  prompt: string;
  options?: string[];
  tiles?: string[];
  answers: string[];
  hint?: string;
  explanation?: string;
  /** Una traduzione scritta può essere giusta anche se diversa da quelle previste. */
  canOverride?: boolean;
}

export interface Pool { lessons: Lesson[]; words: Word[] }

export const ROUND_SIZE = 8;
export const MIN_ITEMS = 3;
type Rng = () => number;

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

const order: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

/**
 * Prima i contenuti dei livelli del grado; se non bastano, si completa con i livelli
 * precedenti. Mai con livelli superiori.
 */
export function pickForGrade<T extends { level: Level }>(items: T[], grade: Grade, count: number, rng: Rng = Math.random): T[] {
  const top = Math.max(...grade.levels.map((l) => order.indexOf(l)));
  const own = shuffle(items.filter((i) => grade.levels.includes(i.level)), rng);
  const lower = shuffle(items.filter((i) => !grade.levels.includes(i.level) && order.indexOf(i.level) < top), rng);
  return [...own, ...lower].slice(0, count);
}

const words = (sentence: string) => sentence.replace(/[.!?]+$/, '').split(/\s+/);

function tilesFor(sentence: string, rng: Rng): string[] {
  const original = words(sentence);
  const mixed = shuffle(original, rng);
  // Evita di presentare le parole già in ordine.
  return mixed.join(' ') === original.join(' ') ? [...mixed.slice(1), mixed[0]!] : mixed;
}

/** Esercizio di una lezione -> domanda (usato nella lezione e nel ripasso). */
export function exerciseQuestion(e: Exercise, level: Level, rng: Rng = Math.random): Question {
  const base = { key: e.id, level, prompt: e.prompt };
  if (e.type === 'choice') {
    return { ...base, kind: 'choice', instruction: e.situation ? 'Cosa dici?' : 'Scegli la risposta', options: shuffle(e.options, rng), answers: [e.answer] };
  }
  if (e.type === 'order') {
    return { ...base, kind: 'tiles', instruction: 'Metti in ordine le parole', tiles: tilesFor(e.answers[0]!, rng), answers: e.answers };
  }
  const instruction = { fill: 'Completa lo spazio', transform: 'Trasforma la frase', fix: 'Riscrivi la frase corretta', translate: 'Traduci in inglese' }[e.type];
  return { ...base, kind: 'write', instruction, answers: e.answers, canOverride: e.type === 'translate' };
}

interface Sentence { key: string; level: Level; it: string; answers: string[] }

function sentences(pool: Pool, type: 'order' | 'translate'): Sentence[] {
  const fromExercises = pool.lessons.flatMap((l) =>
    l.exercises.flatMap((e) => (e.type === type ? [{ key: e.id, level: l.level, it: e.prompt, answers: e.answers }] : [])),
  );
  const fromExamples = [...pool.lessons, ...pool.words].flatMap((item) =>
    item.examples.map((x, i) => ({ key: `${item.id}#${i}`, level: item.level, it: x.it, answers: [x.en] })),
  );
  return [...fromExercises, ...fromExamples];
}

interface Mistake { key: string; level: Level; wrong: string; answers: string[]; why?: string }

const mistakes = (pool: Pool): Mistake[] =>
  pool.lessons.flatMap((l) => [
    ...l.commonMistakes.map((m, i) => ({ key: `${l.id}!${i}`, level: l.level, wrong: m.wrong, answers: [m.right], why: m.why })),
    ...l.exercises.flatMap((e) => (e.type === 'fix' ? [{ key: e.id, level: l.level, wrong: e.prompt, answers: e.answers }] : [])),
  ]);

/** Domande di una partita. Lista vuota = contenuti sbloccati insufficienti. */
export function buildQuestions(mode: Exclude<ModeId, 'match'>, grade: Grade, pool: Pool, rng: Rng = Math.random): Question[] {
  let questions: Question[];

  if (mode === 'order') {
    let items = sentences(pool, 'order').filter((s) => words(s.answers[0]!).length >= 3);
    if (grade.id === 'advanced' || grade.id === 'expert') {
      const long = items.filter((s) => words(s.answers[0]!).length >= 5);
      if (long.length >= MIN_ITEMS) items = long;
    }
    questions = pickForGrade(items, grade, ROUND_SIZE, rng).map((s) => ({
      key: s.key,
      level: s.level,
      kind: 'tiles',
      instruction: 'Metti in ordine le parole',
      prompt: grade.id === 'expert' ? '' : s.it,
      tiles: tilesFor(s.answers[0]!, rng),
      answers: s.answers,
      hint: grade.hints ? `La frase inizia con «${words(s.answers[0]!)[0]}».` : undefined,
    }));
  } else if (mode === 'translate') {
    const items = sentences(pool, 'translate');
    questions = pickForGrade(items, grade, ROUND_SIZE, rng).map((s) => {
      const base = { key: s.key, level: s.level, instruction: 'Traduci in inglese', prompt: s.it, answers: s.answers };
      if (!grade.choices) return { ...base, kind: 'write', canOverride: true };
      const others = [...new Set(items.map((o) => o.answers[0]!))].filter((a) => !s.answers.includes(a));
      return { ...base, kind: 'choice', options: shuffle([s.answers[0]!, ...shuffle(others, rng).slice(0, 2)], rng) };
    });
    if (grade.choices) questions = questions.filter((q) => q.options!.length === 3);
  } else if (mode === 'hunt') {
    questions = pickForGrade(mistakes(pool), grade, ROUND_SIZE, rng).map((m) => {
      const base = { key: m.key, level: m.level, answers: m.answers, explanation: m.why };
      return grade.choices
        ? { ...base, kind: 'choice', instruction: 'Quale frase è corretta?', prompt: '', options: shuffle([m.wrong, m.answers[0]!], rng) }
        : { ...base, kind: 'write', instruction: 'Trova l’errore e riscrivi la frase corretta', prompt: m.wrong };
    });
  } else {
    const items = pool.lessons.flatMap((l) =>
      l.exercises.flatMap((e) => (e.type === 'choice' && e.situation ? [{ exercise: e, level: l.level }] : [])),
    );
    questions = pickForGrade(items, grade, ROUND_SIZE, rng).map((i) => exerciseQuestion(i.exercise, i.level, rng));
  }

  return questions.length >= MIN_ITEMS ? questions : [];
}

export interface Pair { id: string; level: Level; en: string; it: string }

/** Coppie per gli abbinamenti, senza traduzioni o parole ripetute. */
export function buildPairs(grade: Grade, pool: Pool, rng: Rng = Math.random): Pair[] {
  const seen = new Set<string>();
  const unique = shuffle(pool.words, rng).filter((w) => {
    if (seen.has(`en:${w.en}`) || seen.has(`it:${w.it}`)) return false;
    seen.add(`en:${w.en}`).add(`it:${w.it}`);
    return true;
  });
  const pairs = pickForGrade(unique, grade, grade.choices ? 5 : 6, rng).map(({ id, level, en, it }) => ({ id, level, en, it }));
  return pairs.length >= MIN_ITEMS ? pairs : [];
}

export const pointsFor = (correct: number, grade: Grade) => Math.round(correct * 10 * grade.multiplier);

export interface GameResult { grade: GradeId; correct: number; total: number }

/** Una partita troppo corta non conta per la promozione. */
export const MIN_FOR_PROMOTION = 5;

/** Grado successivo se nelle ultime 3 partite del grado attuale le risposte giuste sono almeno l'80%. */
export function promotion(history: GameResult[], current: GradeId): GradeId | undefined {
  const next = grades[grades.findIndex((g) => g.id === current) + 1];
  const last = history.filter((r) => r.grade === current && r.total >= MIN_FOR_PROMOTION).slice(-3);
  if (!next || last.length < 3) return undefined;
  const correct = last.reduce((s, r) => s + r.correct, 0);
  const total = last.reduce((s, r) => s + r.total, 0);
  return correct / total >= 0.8 ? next.id : undefined;
}
