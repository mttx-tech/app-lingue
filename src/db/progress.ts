import { findCardContent } from '../engine/content.ts';
import { db } from './db.ts';
import { getActivityDays } from './games.ts';
import { getPlacement } from './placement.ts';
import { savedIds } from './saved.ts';
import { addCard, getQueue, removeCardIfNew } from './srs.ts';

export type Theme = 'system' | 'light' | 'dark';

export const getTheme = async (): Promise<Theme> => ((await db.settings.get('theme'))?.value as Theme) ?? 'system';
export const setTheme = (value: Theme) => db.settings.put({ key: 'theme', value });

/** Completare una lezione mette anche la sua regola nel ripasso. */
export async function completeLesson(id: string): Promise<void> {
  await db.lessons.put({ id, completedAt: Date.now() });
  await addCard(id);
}

export async function uncompleteLesson(id: string): Promise<void> {
  await db.lessons.delete(id);
  await removeCardIfNew(id);
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Giorni consecutivi con attività. La serie resta viva se oggi non hai ancora studiato ma ieri sì. */
export function streakFrom(timestamps: number[], now = new Date()): number {
  const days = new Set(timestamps.map((t) => dayKey(new Date(t))));
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export async function getSummary() {
  const saved = await savedIds();
  const [done, reviews, stats, queue, gameDays, placement] = await Promise.all([
    db.lessons.toArray(),
    db.reviewLog.toArray(),
    db.gameStats.toArray(),
    getQueue((id) => saved.has(id) || findCardContent(id) !== undefined),
    getActivityDays(),
    getPlacement(),
  ]);
  return {
    completed: new Set(done.map((l) => l.id)),
    streak: streakFrom([...done.map((l) => l.completedAt), ...reviews.map((r) => r.at), ...gameDays]),
    xp: stats.reduce((sum, s) => sum + s.xp, 0),
    reviews: reviews.length,
    due: queue.length,
    saved: saved.size,
    placement,
  };
}
