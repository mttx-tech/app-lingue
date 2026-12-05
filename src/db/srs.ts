// Salvataggio delle schede di ripasso. L'id della scheda è l'id della lezione o della parola.
import { buildQueue, newState, schedule, startOfDay, type Rating, type SrsState } from '../engine/srs.ts';
import { db, type Card } from './db.ts';

const stateOf = (card: Card): SrsState => (card.fsrs as SrsState | undefined) ?? newState(new Date(card.due));
export { stateOf };

/** Aggiunge la scheda, senza toccare quelle già esistenti. */
export async function addCard(id: string, now = new Date()): Promise<void> {
  await db.transaction('rw', db.cards, async () => {
    if (await db.cards.get(id)) return;
    const state = newState(now);
    await db.cards.add({ id, due: state.due, fsrs: state });
  });
}

/** Toglie la scheda solo se non è mai stata ripassata: la storia non si perde per un tocco sbagliato. */
export async function removeCardIfNew(id: string): Promise<void> {
  await db.transaction('rw', db.cards, db.reviewLog, async () => {
    if ((await db.reviewLog.where('cardId').equals(id).count()) === 0) await db.cards.delete(id);
  });
}

/** Crea le schede mancanti per le lezioni completate (progressi dello step 4 o di un backup). */
export async function syncCards(): Promise<void> {
  for (const lesson of await db.lessons.toArray()) await addCard(lesson.id);
}

export async function getQueue(exists: (id: string) => boolean, now = new Date()): Promise<Card[]> {
  const [cards, log] = await Promise.all([
    db.cards.toArray(),
    db.reviewLog.where('at').aboveOrEqual(startOfDay(now)).toArray(),
  ]);
  return buildQueue(cards.filter((c) => exists(c.id)), log, now);
}

/** Registra il voto, calcola la prossima scadenza e assegna 10 XP se la risposta c'era. */
export async function rateCard(id: string, rating: Rating, now = new Date()): Promise<void> {
  await db.transaction('rw', db.cards, db.reviewLog, db.gameStats, async () => {
    const card = await db.cards.get(id);
    if (!card) return;
    const state = schedule(stateOf(card), rating, now);
    await db.cards.put({ id, due: state.due, fsrs: state });
    await db.reviewLog.add({ cardId: id, rating, at: now.getTime() });

    const today = await db.reviewLog.where('at').aboveOrEqual(startOfDay(now)).toArray();
    const stat = (await db.gameStats.get('review')) ?? { mode: 'review', record: 0, xp: 0, plays: 0 };
    await db.gameStats.put({
      ...stat,
      xp: stat.xp + (rating > 1 ? 10 : 0),
      plays: stat.plays + 1, // per il ripasso: numero di schede
      record: Math.max(stat.record, today.length), // più schede in un giorno
    });
  });
}
