// Database locale (IndexedDB tramite Dexie). Le 5 tabelle decise allo step 2.
import Dexie, { type EntityTable } from 'dexie';

export interface Setting { key: string; value: unknown }
/** Scheda SRS: i campi dell'algoritmo FSRS arrivano allo step 5 (dentro `fsrs`). */
export interface Card { id: string; due: number; fsrs?: Record<string, unknown> }
export interface LessonProgress { id: string; completedAt: number }
export interface ReviewEntry { id?: number; cardId: string; rating: number; at: number }
export interface GameStat { mode: string; record: number; xp: number; plays: number }

export const db = new Dexie('app-lingue') as Dexie & {
  settings: EntityTable<Setting, 'key'>;
  cards: EntityTable<Card, 'id'>;
  lessons: EntityTable<LessonProgress, 'id'>;
  reviewLog: EntityTable<ReviewEntry, 'id'>;
  gameStats: EntityTable<GameStat, 'mode'>;
};

db.version(1).stores({
  settings: 'key',
  cards: 'id, due',
  lessons: 'id, completedAt',
  reviewLog: '++id, cardId, at',
  gameStats: 'mode',
});
