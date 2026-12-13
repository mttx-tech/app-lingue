import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '../src/db/db.ts';
import { getGrade } from '../src/db/games.ts';
import { getPlacement, savePlacement } from '../src/db/placement.ts';
import { unlockedPool } from '../src/db/pool.ts';
import { placementQuestions } from '../src/engine/content.ts';
import { placementResult } from '../src/engine/placement.ts';
import { levels, type Level } from '../src/schema/content.ts';

/** Risposte finte: `right[level]` risposte giuste su 4 per ogni livello. */
const answers = (right: Partial<Record<Level, number>>) =>
  levels.filter((l) => l !== 'C2').flatMap((level) => [0, 1, 2, 3].map((i) => ({ level, correct: i < (right[level] ?? 0) })));

describe('calcolo del livello', () => {
  it('nessun livello superato: si parte da A1', () => {
    expect(placementResult(answers({ A1: 2 }))).toMatchObject({ mastered: undefined, start: 'A1' });
  });
  it('si parte dal livello dopo l’ultimo superato', () => {
    expect(placementResult(answers({ A1: 4, A2: 3, B1: 1 }))).toMatchObject({ mastered: 'A2', start: 'B1' });
  });
  it('non si saltano livelli', () => {
    expect(placementResult(answers({ A1: 2, A2: 4, B1: 4 })).start).toBe('A1');
  });
  it('tutto giusto: si parte da C1', () => {
    expect(placementResult(answers({ A1: 4, A2: 4, B1: 4, B2: 4, C1: 4 }))).toMatchObject({ mastered: 'C1', start: 'C1' });
  });
  it('il test vero ha 4 domande per livello', () => {
    for (const level of levels.filter((l) => l !== 'C2')) expect(placementQuestions.filter((q) => q.level === level)).toHaveLength(4);
  });
});

describe('salvataggio', () => {
  beforeEach(async () => {
    await Promise.all(db.tables.map((t) => t.clear()));
  });
  it('imposta il grado del Gioco e sblocca le lezioni dei livelli inferiori', async () => {
    expect((await unlockedPool()).lessons).toHaveLength(0);
    await savePlacement(placementResult(answers({ A1: 4, A2: 4 })));
    expect(await getPlacement()).toMatchObject({ start: 'B1', mastered: 'A2' });
    expect(await getGrade()).toBe('intermediate');
    const pool = await unlockedPool();
    expect(pool.lessons.length).toBeGreaterThan(10);
    expect(pool.lessons.every((l) => l.level === 'A1' || l.level === 'A2')).toBe(true);
  });
});
