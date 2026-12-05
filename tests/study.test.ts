import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { exportBackup, parseBackup, restoreBackup } from '../src/db/backup.ts';
import { db } from '../src/db/db.ts';
import { getGrade, saveGame } from '../src/db/games.ts';
import { completeLesson, getSummary, uncompleteLesson } from '../src/db/progress.ts';
import { addCard, getQueue, rateCard, syncCards } from '../src/db/srs.ts';

const lesson = 'en.a2.past-simple';
const exists = () => true;

beforeEach(async () => {
  await Promise.all(db.tables.map((t) => t.clear()));
});

describe('schede di ripasso', () => {
  it('completare una lezione crea la scheda; annullare subito la toglie', async () => {
    await completeLesson(lesson);
    expect(await db.cards.count()).toBe(1);
    await uncompleteLesson(lesson);
    expect(await db.cards.count()).toBe(0);
  });
  it('dopo un ripasso la scheda esce dalla coda di oggi e non si cancella', async () => {
    await completeLesson(lesson);
    await rateCard(lesson, 3);
    expect(await getQueue(exists)).toHaveLength(0);
    expect(await db.reviewLog.count()).toBe(1);
    await uncompleteLesson(lesson);
    expect(await db.cards.count()).toBe(1);
    expect((await getSummary()).xp).toBe(10);
  });
  it('aggiungere due volte non azzera la scheda', async () => {
    await addCard('en.food.check');
    await rateCard('en.food.check', 4);
    const before = await db.cards.get('en.food.check');
    await addCard('en.food.check');
    expect(await db.cards.get('en.food.check')).toEqual(before);
  });
  it('lo stato di ripasso sopravvive al backup', async () => {
    await addCard('en.food.check');
    await rateCard('en.food.check', 3);
    const before = await db.cards.get('en.food.check');
    const json = JSON.stringify(await exportBackup());
    await db.cards.clear();
    await restoreBackup(parseBackup(json));
    expect(await db.cards.get('en.food.check')).toEqual(before);
  });
  it('recupera le lezioni completate prima di questo step', async () => {
    await db.lessons.put({ id: lesson, completedAt: Date.now() });
    await syncCards();
    expect(await getQueue(exists)).toHaveLength(1);
  });
});

describe('partite', () => {
  const result = { grade: 'beginner' as const, correct: 7, total: 8 };
  it('salva punti e record, e promuove alla terza partita', async () => {
    expect(await saveGame('order', result)).toMatchObject({ points: 70, newRecord: true });
    expect((await saveGame('order', result)).promotedTo).toBeUndefined();
    expect(await saveGame('translate', result)).toMatchObject({ promotedTo: 'intermediate' });
    expect(await getGrade()).toBe('intermediate');
    expect(await getSummary()).toMatchObject({ xp: 210, streak: 1 });
  });
});
