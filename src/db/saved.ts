// «Da Imparare»: parole e frasi salvate dal lettore. Ognuna ha anche la sua scheda di ripasso.
import { normalize } from '../engine/reader.ts';
import { db, type Saved } from './db.ts';
import { addCard } from './srs.ts';

/** Lo stesso testo, scritto con maiuscole o punteggiatura diverse, è la stessa voce. */
export const savedId = (en: string): string => `saved.${normalize(en)}`;

export async function saveItem(item: Omit<Saved, 'id' | 'addedAt'>, now = new Date()): Promise<void> {
  const id = savedId(item.en);
  await db.transaction('rw', db.saved, db.cards, async () => {
    if (!(await db.saved.get(id))) await db.saved.add({ ...item, id, addedAt: now.getTime() });
    await addCard(id, now);
  });
}

export async function removeItem(id: string): Promise<void> {
  await db.transaction('rw', db.saved, db.cards, async () => {
    await db.saved.delete(id);
    await db.cards.delete(id);
  });
}

export const savedIds = async (): Promise<Set<string>> => new Set((await db.saved.toCollection().primaryKeys()).map(String));
