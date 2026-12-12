// Database locale (IndexedDB tramite Dexie): le 5 tabelle decise allo step 2 più «Da Imparare».
import Dexie, { type EntityTable } from 'dexie';

export interface Setting { key: string; value: unknown }
/** Scheda SRS: i campi dell'algoritmo FSRS arrivano allo step 5 (dentro `fsrs`). */
export interface Card { id: string; due: number; fsrs?: Record<string, unknown> }
export interface LessonProgress { id: string; completedAt: number }
export interface ReviewEntry { id?: number; cardId: string; rating: number; at: number }
export interface GameStat { mode: string; record: number; xp: number; plays: number }

/** Parola o frase salvata dal lettore; il suo id è anche quello della scheda di ripasso. */
export interface Saved {
  id: string;
  en: string;
  it: string;
  kind: 'word' | 'phrase';
  /** Frase in cui è stata trovata, con la sua traduzione. */
  context?: string;
  contextIt?: string;
  /** Testo del lettore da cui viene. */
  source?: string;
  voice?: string;
  addedAt: number;
}

export const db = new Dexie('app-lingue') as Dexie & {
  settings: EntityTable<Setting, 'key'>;
  cards: EntityTable<Card, 'id'>;
  lessons: EntityTable<LessonProgress, 'id'>;
  reviewLog: EntityTable<ReviewEntry, 'id'>;
  gameStats: EntityTable<GameStat, 'mode'>;
  saved: EntityTable<Saved, 'id'>;
};

db.version(1).stores({
  settings: 'key',
  cards: 'id, due',
  lessons: 'id, completedAt',
  reviewLog: '++id, cardId, at',
  gameStats: 'mode',
});
db.version(2).stores({ saved: 'id, addedAt' });
