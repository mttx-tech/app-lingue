// Test di piazzamento: calcolo del livello di partenza.
import { levels, type Level } from '../schema/content.ts';

export const levelIndex = (level: Level) => levels.indexOf(level);

/** Un livello è superato con almeno il 75% di risposte giuste (3 su 4). */
export const PASS = 0.75;

export interface PlacementResult {
  scores: { level: Level; correct: number; total: number }[];
  /** Ultimo livello superato, salendo da A1 senza salti. */
  mastered?: Level;
  /** Livello da cui iniziare le lezioni: quello dopo l'ultimo superato. */
  start: Level;
}

/** Prima lezione non completata dal livello di partenza in su; se non c'è, la prima rimasta. */
export function nextLesson<T extends { id: string; level: Level }>(lessons: T[], completed: Set<string>, start: Level = 'A1'): T | undefined {
  const open = lessons.filter((l) => !completed.has(l.id));
  return open.find((l) => levelIndex(l.level) >= levelIndex(start)) ?? open[0];
}

export function placementResult(answers: { level: Level; correct: boolean }[]): PlacementResult {
  const scores = levels.map((level) => {
    const items = answers.filter((a) => a.level === level);
    return { level, correct: items.filter((a) => a.correct).length, total: items.length };
  });
  let mastered: Level | undefined;
  for (const s of scores) {
    if (s.total === 0 || s.correct / s.total < PASS) break;
    mastered = s.level;
  }
  const start = mastered ? levels[Math.min(levelIndex(mastered) + 1, levels.length - 1)]! : 'A1';
  return { scores, mastered, start };
}
