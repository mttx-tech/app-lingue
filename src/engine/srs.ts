// Ripasso a intervalli (algoritmo FSRS). Funzioni pure: il salvataggio è in db/srs.ts.
import { createEmptyCard, fsrs, type Card as FsrsCard, type Grade } from 'ts-fsrs';

export const DAILY_LIMIT = 15;

/** 1 Di nuovo, 2 Difficile, 3 Bene, 4 Facile */
export type Rating = 1 | 2 | 3 | 4;
export const ratingLabels: Record<Rating, string> = { 1: 'Di nuovo', 2: 'Difficile', 3: 'Bene', 4: 'Facile' };

// Si studia una volta al giorno: niente passi di pochi minuti, intervalli sempre di almeno 1 giorno.
const scheduler = fsrs({ request_retention: 0.9, enable_short_term: false });

/** Stato FSRS salvato nel database: le date diventano numeri, così passano nel backup JSON. */
export type SrsState = Omit<FsrsCard, 'due' | 'last_review'> & { due: number; last_review?: number };

const toState = ({ due, last_review, ...rest }: FsrsCard): SrsState => ({
  ...rest,
  due: due.getTime(),
  ...(last_review && { last_review: last_review.getTime() }),
});

const toCard = ({ due, last_review, ...rest }: SrsState): FsrsCard => ({
  ...rest,
  due: new Date(due),
  last_review: last_review === undefined ? undefined : new Date(last_review),
});

export const newState = (now: Date): SrsState => toState(createEmptyCard(now));

export const schedule = (state: SrsState, rating: Rating, now: Date): SrsState =>
  toState(scheduler.next(toCard(state), now, rating as Grade).card);

/** Giorni di attesa per ciascun voto, da mostrare sui pulsanti. */
export function intervals(state: SrsState, now: Date): Record<Rating, number> {
  const days = (r: Rating) => schedule(state, r, now).scheduled_days;
  return { 1: days(1), 2: days(2), 3: days(3), 4: days(4) };
}

export const startOfDay = (now: Date) => new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
export const endOfDay = (now: Date) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - 1;

/**
 * Schede da ripassare oggi: quelle in scadenza entro stasera, le più arretrate per prime.
 * Il limite è giornaliero: le schede già ripassate oggi occupano il loro posto.
 */
export function buildQueue<T extends { id: string; due: number }>(
  cards: T[],
  log: { cardId: string; at: number }[],
  now: Date,
  limit = DAILY_LIMIT,
): T[] {
  const reviewedToday = new Set(log.filter((e) => e.at >= startOfDay(now)).map((e) => e.cardId));
  return cards
    .filter((c) => c.due <= endOfDay(now) && !reviewedToday.has(c.id))
    .sort((a, b) => a.due - b.due)
    .slice(0, Math.max(0, limit - reviewedToday.size));
}
