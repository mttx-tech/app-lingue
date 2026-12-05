// Controlli sui contenuti reali (oltre a scripts/validate.ts).
import { describe, expect, it } from 'vitest';
import { isCorrect } from '../src/engine/answers.ts';
import { course, lessons } from '../src/engine/content.ts';
import { buildPairs, buildQuestions, exerciseQuestion, getGradeInfo } from '../src/engine/games.ts';

describe('lezioni', () => {
  it('seguono l’ordine del corso', () => {
    expect(lessons.map((l) => l.id)).toEqual(course.grammar);
  });
  it('ogni lezione ha esercizi vari e almeno una situazione', () => {
    for (const lesson of lessons) {
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(10);
      expect(new Set(lesson.exercises.map((e) => e.type)).size, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.exercises.some((e) => e.type === 'choice' && e.situation), lesson.id).toBe(true);
      expect(lesson.commonMistakes.length, lesson.id).toBeGreaterThanOrEqual(3);
    }
  });
  it('la soluzione di ogni esercizio viene accettata', () => {
    for (const lesson of lessons) {
      for (const exercise of lesson.exercises) {
        const q = exerciseQuestion(exercise, lesson.level);
        const solution = q.kind === 'choice' ? q.options!.find((o) => isCorrect(o, q.answers)) : q.answers[0];
        expect(solution, exercise.id).toBeDefined();
        if (q.kind === 'tiles') expect(q.tiles!.slice().sort(), exercise.id).toEqual(q.answers[0]!.replace(/[.!?]+$/, '').split(' ').sort());
      }
    }
  });
});

describe('gioco con tutte le lezioni A1', () => {
  const pool = { lessons: lessons.filter((l) => l.level === 'A1'), words: [] };
  it('ogni modalità ha partite complete per il Principiante', () => {
    const beginner = getGradeInfo('beginner');
    for (const mode of ['order', 'translate', 'hunt', 'situations'] as const) {
      expect(buildQuestions(mode, beginner, pool), mode).toHaveLength(8);
    }
    expect(buildPairs(beginner, pool)).toEqual([]); // gli abbinamenti usano solo le parole
  });
});
