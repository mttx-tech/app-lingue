import { describe, expect, it } from 'vitest';
import pastSimple from '../content/en/grammar/a2/past-simple.json';
import food from '../content/en/vocab/food.json';
import { isCorrect } from '../src/engine/answers.ts';
import { buildPairs, buildQuestions, getGradeInfo, pickForGrade, promotion, type GameResult, type Pool } from '../src/engine/games.ts';
import { buildQueue, intervals, newState, schedule } from '../src/engine/srs.ts';
import type { Lesson, Word } from '../src/schema/content.ts';

const pool: Pool = { lessons: [pastSimple as unknown as Lesson], words: food.words as unknown as Word[] };
const empty: Pool = { lessons: [], words: [] };
const beginner = getGradeInfo('beginner');
const intermediate = getGradeInfo('intermediate');

describe('confronto delle risposte', () => {
  it('ignora maiuscole, punteggiatura, apostrofi e contrazioni', () => {
    expect(isCorrect('i did not go there', ["I didn’t go there."])).toBe(true);
    expect(isCorrect('She cannot swim.', ["She can't swim"])).toBe(true);
  });
  it('non accetta risposte sbagliate o vuote', () => {
    expect(isCorrect("I didn't went there", ["I didn't go there."])).toBe(false);
    expect(isCorrect('  ', ['go'])).toBe(false);
  });
});

describe('SRS', () => {
  const now = new Date(2026, 11, 3, 10);
  it('voti migliori allontanano la scadenza', () => {
    const days = intervals(newState(now), now);
    expect(days[1]).toBeGreaterThanOrEqual(1);
    expect(days[2]).toBeGreaterThanOrEqual(days[1]);
    expect(days[3]).toBeGreaterThanOrEqual(days[2]);
    expect(days[4]).toBeGreaterThan(days[3]);
  });
  it('gli intervalli crescono con i ripassi riusciti', () => {
    const first = schedule(newState(now), 3, now);
    const second = schedule(first, 3, new Date(first.due));
    expect(second.scheduled_days).toBeGreaterThan(first.scheduled_days);
    expect(second.reps).toBe(2);
  });
  const cards = Array.from({ length: 20 }, (_, i) => ({ id: `c${i}`, due: now.getTime() - i }));
  it('al massimo 15 schede al giorno, le più arretrate per prime', () => {
    const queue = buildQueue(cards, [], now);
    expect(queue).toHaveLength(15);
    expect(queue[0]!.id).toBe('c19');
    const log = cards.slice(0, 15).map((c) => ({ cardId: c.id, at: now.getTime() }));
    expect(buildQueue(cards, log, now)).toHaveLength(0);
  });
  it('include le scadenze di stasera, non quelle di domani', () => {
    const queue = buildQueue(
      [{ id: 'stasera', due: new Date(2026, 11, 3, 22).getTime() }, { id: 'domani', due: new Date(2026, 11, 4, 1).getTime() }],
      [],
      now,
    );
    expect(queue.map((c) => c.id)).toEqual(['stasera']);
  });
});

describe('giochi', () => {
  it('ogni modalità produce domande coerenti con i contenuti di esempio', () => {
    for (const grade of [beginner, intermediate]) {
      for (const mode of ['order', 'translate', 'hunt', 'situations'] as const) {
        const questions = buildQuestions(mode, grade, pool);
        expect(questions.length, mode).toBeGreaterThanOrEqual(3);
        for (const q of questions) {
          if (q.kind === 'choice') expect(q.options!.some((o) => isCorrect(o, q.answers)), q.key).toBe(true);
          if (q.kind === 'tiles') expect([...q.tiles!].sort()).toEqual(q.answers[0]!.replace(/[.!?]+$/, '').split(' ').sort());
        }
      }
      expect(buildPairs(grade, pool).length).toBeGreaterThanOrEqual(5);
    }
  });
  it('senza contenuti sbloccati non c’è partita', () => {
    expect(buildQuestions('translate', beginner, empty)).toEqual([]);
    expect(buildPairs(beginner, empty)).toEqual([]);
  });
  it('principiante a scelta multipla, intermedio con risposte scritte', () => {
    expect(buildQuestions('translate', beginner, pool).every((q) => q.kind === 'choice')).toBe(true);
    expect(buildQuestions('translate', intermediate, pool).every((q) => q.kind === 'write')).toBe(true);
  });
  it('non pesca mai livelli superiori al grado', () => {
    const items = [{ level: 'A1' as const }, { level: 'B2' as const }];
    expect(pickForGrade(items, intermediate, 5)).toEqual([{ level: 'A1' }]);
  });
});

describe('promozione', () => {
  const game = (correct: number, total = 8): GameResult => ({ grade: 'beginner', correct, total });
  it('serve l’80% su 3 partite', () => {
    expect(promotion([game(7), game(7), game(6)], 'beginner')).toBe('intermediate');
    expect(promotion([game(6), game(6), game(6)], 'beginner')).toBeUndefined();
    expect(promotion([game(8), game(8)], 'beginner')).toBeUndefined();
  });
  it('le partite troppo brevi non contano', () => {
    expect(promotion([game(3, 3), game(3, 3), game(3, 3)], 'beginner')).toBeUndefined();
  });
});
