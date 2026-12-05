import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { exportBackup, parseBackup, restoreBackup } from '../src/db/backup.ts';
import { db } from '../src/db/db.ts';
import { completeLesson, streakFrom } from '../src/db/progress.ts';

const at = (day: number, hour = 12) => new Date(2026, 11, day, hour).getTime();

describe('serie di giorni', () => {
  const now = new Date(2026, 11, 3, 9);
  it('conta i giorni consecutivi', () => expect(streakFrom([at(1), at(2), at(3), at(3, 20)], now)).toBe(3));
  it('resta viva se oggi non hai ancora studiato', () => expect(streakFrom([at(1), at(2)], now)).toBe(2));
  it('si azzera dopo un giorno saltato', () => expect(streakFrom([at(1)], now)).toBe(0));
});

describe('backup', () => {
  beforeEach(async () => {
    await Promise.all(db.tables.map((t) => t.clear()));
  });

  it('esporta e ripristina i progressi', async () => {
    await completeLesson('en.a2.past-simple');
    const json = JSON.stringify(await exportBackup());
    await db.lessons.clear();
    await restoreBackup(parseBackup(json));
    expect(await db.lessons.get('en.a2.past-simple')).toBeDefined();
  });

  it('rifiuta un file estraneo', () => {
    expect(() => parseBackup('{"app":"altro"}')).toThrow();
  });

  it('non perde dati se il ripristino fallisce', async () => {
    await completeLesson('en.a2.past-simple');
    const backup = await exportBackup();
    backup.data.lessons.push(backup.data.lessons[0]!); // id duplicato
    await expect(restoreBackup(backup)).rejects.toThrow();
    expect(await db.lessons.count()).toBe(1);
  });
});
