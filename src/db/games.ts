// Grado scelto, risultati delle partite, record e giorni di attività (tabelle settings e gameStats).
import { getGradeInfo, pointsFor, promotion, type GameResult, type GradeId, type ModeId } from '../engine/games.ts';
import { startOfDay } from '../engine/srs.ts';
import { db } from './db.ts';

const read = async <T>(key: string, fallback: T): Promise<T> => ((await db.settings.get(key))?.value as T) ?? fallback;
const readList = async <T>(key: string): Promise<T[]> => {
  const value = await read<unknown>(key, []);
  return Array.isArray(value) ? (value as T[]) : [];
};

export const getGrade = async (): Promise<GradeId> => getGradeInfo(await read<GradeId>('grade', 'beginner')).id;
export const setGrade = (value: GradeId) => db.settings.put({ key: 'grade', value });

export const getActivityDays = () => readList<number>('activityDays');

/** Segna il giorno come studiato (conta per la serie di giorni). */
export async function markActivity(now = new Date()): Promise<void> {
  await db.transaction('rw', db.settings, async () => {
    const days = await getActivityDays();
    if (!days.includes(startOfDay(now))) await db.settings.put({ key: 'activityDays', value: [...days, startOfDay(now)] });
  });
}

export interface Outcome { points: number; record: number; newRecord: boolean; promotedTo?: GradeId }

export async function saveGame(mode: ModeId, result: GameResult, now = new Date()): Promise<Outcome> {
  return db.transaction('rw', db.settings, db.gameStats, async () => {
    const points = pointsFor(result.correct, getGradeInfo(result.grade));
    const stat = (await db.gameStats.get(mode)) ?? { mode, record: 0, xp: 0, plays: 0 };
    const newRecord = points > stat.record;
    const record = Math.max(stat.record, points);
    await db.gameStats.put({ mode, record, xp: stat.xp + points, plays: stat.plays + 1 });

    const days = await getActivityDays();
    if (!days.includes(startOfDay(now))) await db.settings.put({ key: 'activityDays', value: [...days, startOfDay(now)] });

    let history = [...(await readList<GameResult>('recentGames')), result].slice(-30);
    const promotedTo = promotion(history, result.grade);
    if (promotedTo) {
      // Dopo la promozione si riparte da zero.
      history = history.filter((r) => r.grade !== result.grade);
      await setGrade(promotedTo);
    }
    await db.settings.put({ key: 'recentGames', value: history });
    return { points, record, newRecord, promotedTo };
  });
}
