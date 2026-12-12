// Esporta/importa i progressi in un file JSON (passaggio PC <-> telefono).
import { z } from 'zod';
import { db } from './db.ts';

const num = z.number();
const backupSchema = z.object({
  app: z.literal('app-lingue'),
  version: z.literal(1),
  exportedAt: z.string(),
  data: z.object({
    settings: z.array(z.object({ key: z.string(), value: z.unknown() })),
    cards: z.array(z.object({ id: z.string(), due: num, fsrs: z.record(z.string(), z.unknown()).optional() })),
    lessons: z.array(z.object({ id: z.string(), completedAt: num })),
    reviewLog: z.array(z.object({ id: num.optional(), cardId: z.string(), rating: num, at: num })),
    gameStats: z.array(z.object({ mode: z.string(), record: num, xp: num, plays: num })),
    // Assente nei backup fatti prima di «Da Imparare».
    saved: z.array(z.object({
      id: z.string(), en: z.string(), it: z.string(), kind: z.enum(['word', 'phrase']), addedAt: num,
      context: z.string().optional(), contextIt: z.string().optional(), source: z.string().optional(), voice: z.string().optional(),
    })).default([]),
  }),
});

export type Backup = z.infer<typeof backupSchema>;

export async function exportBackup(): Promise<Backup> {
  return db.transaction('r', db.tables, async () => ({
    app: 'app-lingue' as const,
    version: 1 as const,
    exportedAt: new Date().toISOString(),
    data: {
      settings: await db.settings.toArray(),
      cards: await db.cards.toArray(),
      lessons: await db.lessons.toArray(),
      reviewLog: await db.reviewLog.toArray(),
      gameStats: await db.gameStats.toArray(),
      saved: await db.saved.toArray(),
    },
  }));
}

/** Legge e controlla il file senza toccare il database. Lancia un errore se non è valido. */
export function parseBackup(json: string): Backup {
  return backupSchema.parse(JSON.parse(json));
}

/** Sostituisce tutti i progressi: o va tutto a buon fine, o non cambia nulla. */
export async function restoreBackup({ data }: Backup): Promise<void> {
  await db.transaction('rw', db.tables, async () => {
    await Promise.all(db.tables.map((t) => t.clear()));
    await db.settings.bulkAdd(data.settings.map((s) => ({ key: s.key, value: s.value })));
    await db.cards.bulkAdd(data.cards);
    await db.lessons.bulkAdd(data.lessons);
    await db.reviewLog.bulkAdd(data.reviewLog);
    await db.gameStats.bulkAdd(data.gameStats);
    await db.saved.bulkAdd(data.saved);
  });
}
