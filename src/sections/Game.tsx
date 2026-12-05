import { useLiveQuery } from 'dexie-react-hooks';
import { useCallback, useEffect, useState } from 'react';
import { db } from '../db/db.ts';
import { getGrade, saveGame, setGrade, type Outcome } from '../db/games.ts';
import { unlockedPool } from '../db/pool.ts';
import {
  buildPairs, buildQuestions, getGradeInfo, grades, MIN_FOR_PROMOTION, modes,
  type Grade, type ModeId, type Pair, type Pool, type Question,
} from '../engine/games.ts';
import { Page, Row } from '../ui/components.tsx';
import { Quiz } from '../ui/Quiz.tsx';
import { Match } from './Match.tsx';
import { Review } from './Review.tsx';

const isReady = (mode: ModeId, grade: Grade, pool: Pool) =>
  (mode === 'match' ? buildPairs(grade, pool) : buildQuestions(mode, grade, pool)).length > 0;

function Menu({ due }: { due: number }) {
  const data = useLiveQuery(async () => ({
    grade: await getGrade(),
    pool: await unlockedPool(),
    records: new Map((await db.gameStats.toArray()).map((s) => [s.mode, s.record])),
  }));
  if (!data) return null;
  const grade = getGradeInfo(data.grade);
  return (
    <Page title="Gioco">
      <h2>Grado</h2>
      <div className="segmented grid">
        {grades.map((g) => (
          <button key={g.id} aria-pressed={g.id === grade.id} onClick={() => void setGrade(g.id)}>{g.name}</button>
        ))}
      </div>
      <p className="muted">{grade.description} Si sale con almeno l’80% di risposte giuste su 3 partite.</p>

      <h2>Modalità</h2>
      <Row href="#/game/review" title="Ripasso del giorno" detail={due === 1 ? '1 scheda' : `${due} schede`} />
      {modes.map((m) => {
        const record = data.records.get(m.id);
        return isReady(m.id, grade, data.pool) ? (
          <Row key={m.id} href={`#/game/${m.id}`} title={m.title} detail={record ? `record ${record}` : '→'} />
        ) : (
          <div className="card row" key={m.id}>
            <span>{m.title}</span>
            <span className="muted">{m.needs}</span>
          </div>
        );
      })}
    </Page>
  );
}

type Round = { grade: Grade; total: number } & ({ questions: Question[] } | { pairs: Pair[] });

async function newRound(mode: ModeId): Promise<Round | null> {
  const grade = getGradeInfo(await getGrade());
  const pool = await unlockedPool();
  if (mode === 'match') {
    const pairs = buildPairs(grade, pool);
    return pairs.length ? { grade, total: pairs.length, pairs } : null;
  }
  const questions = buildQuestions(mode, grade, pool);
  return questions.length ? { grade, total: questions.length, questions } : null;
}

function Play({ mode, onAgain }: { mode: ModeId; onAgain: () => void }) {
  const [round, setRound] = useState<Round | null>();
  const [result, setResult] = useState<Outcome & { correct: number }>();
  const [error, setError] = useState('');
  const { title, needs } = modes.find((m) => m.id === mode)!;

  useEffect(() => {
    let active = true;
    void newRound(mode).then((r) => {
      if (active) setRound(r);
    });
    return () => { active = false; };
  }, [mode]);

  const finish = useCallback(
    (correct: number) => {
      if (!round) return;
      saveGame(mode, { grade: round.grade.id, correct, total: round.total }).then(
        (outcome) => setResult({ ...outcome, correct }),
        () => setError('Errore nel salvataggio del risultato.'),
      );
    },
    [mode, round],
  );

  if (round === undefined) return null;
  if (round === null) {
    return (
      <Page title={title} back="#/game">
        <p className="card">Non ci sono ancora abbastanza contenuti: {needs}.</p>
      </Page>
    );
  }

  if (result) {
    return (
      <Page title="Risultato" back="#/game">
        <div className="stats">
          <div className="card"><strong>{result.correct} / {round.total}</strong><span className="muted">risposte giuste</span></div>
          <div className="card"><strong>{result.points}</strong><span className="muted">punti (XP)</span></div>
        </div>
        <p className="card">{result.newRecord ? 'Nuovo record!' : `Il tuo record in questa modalità: ${result.record}.`}</p>
        {result.promotedTo && <p className="feedback right" role="status">Promozione: ora sei al grado {getGradeInfo(result.promotedTo).name}.</p>}
        {round.total < MIN_FOR_PROMOTION && <p className="muted">Partita troppo breve per contare ai fini della promozione.</p>}
        <button className="button" onClick={onAgain}>Gioca ancora</button>
        <a className="button secondary" href="#/game">Cambia modalità</a>
      </Page>
    );
  }

  const content = 'pairs' in round ? round.pairs : round.questions;
  const fallback = !content.some((c) => round.grade.levels.includes(c.level));
  return (
    <Page title={title} back="#/game">
      <p className="muted">
        Grado {round.grade.name}
        {fallback && ` · non hai ancora contenuti ${round.grade.levels.join('-')}: uso i livelli precedenti`}
      </p>
      {'pairs' in round ? (
        // Per gli abbinamenti il limite vale per l'intero giro.
        <Match pairs={round.pairs} seconds={round.grade.seconds} onFinish={finish} />
      ) : (
        <Quiz questions={round.questions} seconds={round.grade.seconds} onFinish={finish} />
      )}
      <p role="status">{error}</p>
    </Page>
  );
}

export function Game({ mode, due }: { mode?: string; due: number }) {
  const [round, setRound] = useState(0);
  if (mode === 'review') return <Review />;
  const known = modes.find((m) => m.id === mode);
  if (!known) return <Menu due={due} />;
  return <Play key={`${known.id}-${round}`} mode={known.id} onAgain={() => setRound(round + 1)} />;
}
