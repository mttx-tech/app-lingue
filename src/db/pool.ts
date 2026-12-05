// Contenuti sbloccati per il Gioco: lezioni completate, lezioni dei livelli sotto
// quello di partenza (test di piazzamento) e parole messe nel ripasso.
import { findWord, lessons } from '../engine/content.ts';
import type { Pool } from '../engine/games.ts';
import { levelIndex } from '../engine/placement.ts';
import { db } from './db.ts';
import { getPlacement } from './placement.ts';

const defined = <T>(value: T | undefined): value is T => value !== undefined;

export async function unlockedPool(): Promise<Pool> {
  const [done, cardIds, placement] = await Promise.all([
    db.lessons.toArray(),
    db.cards.toCollection().primaryKeys(),
    getPlacement(),
  ]);
  const completed = new Set(done.map((l) => l.id));
  const below = (level: Parameters<typeof levelIndex>[0]) => !!placement && levelIndex(level) < levelIndex(placement.start);
  return {
    lessons: lessons.filter((l) => completed.has(l.id) || below(l.level)),
    words: cardIds.map((id) => findWord(String(id))).filter(defined),
  };
}
