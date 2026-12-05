import { gradeForLevel } from '../engine/games.ts';
import type { PlacementResult } from '../engine/placement.ts';
import type { Level } from '../schema/content.ts';
import { db } from './db.ts';
import { setGrade } from './games.ts';

export interface PlacementInfo { start: Level; mastered?: Level; at: number; skipped?: boolean }

export const getPlacement = async (): Promise<PlacementInfo | undefined> =>
  (await db.settings.get('placement'))?.value as PlacementInfo | undefined;

/** Salva il livello di partenza e imposta il grado del Gioco corrispondente. */
export async function savePlacement(result: PlacementResult, now = Date.now()): Promise<void> {
  await db.transaction('rw', db.settings, async () => {
    const value: PlacementInfo = { start: result.start, at: now, ...(result.mastered && { mastered: result.mastered }) };
    await db.settings.put({ key: 'placement', value });
    await setGrade(gradeForLevel(result.start));
  });
}

export const skipPlacement = () =>
  db.settings.put({ key: 'placement', value: { start: 'A1', at: Date.now(), skipped: true } satisfies PlacementInfo });
