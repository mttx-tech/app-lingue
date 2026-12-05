import { useState } from 'react';
import { savePlacement } from '../db/placement.ts';
import { lessons, placementQuestions } from '../engine/content.ts';
import { shuffle, type Question } from '../engine/games.ts';
import { placementResult, type PlacementResult } from '../engine/placement.ts';
import { Page } from '../ui/components.tsx';
import { Quiz } from '../ui/Quiz.tsx';

const DONT_KNOW = 'Non lo so';

const toQuestion = (q: (typeof placementQuestions)[number]): Question => ({
  key: q.id,
  level: q.level,
  kind: 'choice',
  instruction: 'Scegli la risposta giusta',
  prompt: q.prompt,
  options: [...shuffle(q.options), DONT_KNOW],
  answers: [q.answer],
});

function Result({ result }: { result: PlacementResult }) {
  const first = lessons.find((l) => l.level === result.start);
  return (
    <Page title="Risultato del test" back="#/">
      <p className="card">Livello di partenza consigliato: <strong>{result.start}</strong></p>
      <div className="scroll">
        <table>
          <thead><tr><th>Livello</th><th>Risposte giuste</th></tr></thead>
          <tbody>
            {result.scores.map((s) => (
              <tr key={s.level}><td>{s.level}</td><td>{s.correct} / {s.total}{s.correct / s.total >= 0.75 ? ' ✓' : ''}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">
        {result.mastered
          ? `Hai superato i livelli fino al ${result.mastered} (almeno 3 risposte giuste su 4, senza salti). `
          : 'Conviene partire dall’inizio. '}
        Le lezioni dei livelli precedenti restano sempre aperte e i loro contenuti entrano nel Gioco.
      </p>
      {first ? (
        <a className="button" href={`#/grammar/${first.id}`}>Inizia: {first.title}</a>
      ) : (
        <p className="card">Le lezioni di livello {result.start} non sono ancora disponibili.</p>
      )}
      <a className="button secondary" href="#/">Torna alla Home</a>
    </Page>
  );
}

export function Placement() {
  const [started, setStarted] = useState(false);
  const [questions] = useState(() => placementQuestions.map(toQuestion));
  const [result, setResult] = useState<PlacementResult>();
  const [error, setError] = useState('');

  function finish(_correct: number, answers: boolean[]) {
    const computed = placementResult(questions.map((q, i) => ({ level: q.level, correct: answers[i] ?? false })));
    savePlacement(computed).then(
      () => setResult(computed),
      () => setError('Errore nel salvataggio del risultato.'),
    );
  }

  if (result) return <Result result={result} />;
  return (
    <Page title="Test di piazzamento" back="#/">
      {started ? (
        <Quiz questions={questions} onFinish={finish} />
      ) : (
        <>
          <p>{questions.length} domande a scelta multipla, dalla più facile alla più difficile (circa 5 minuti).</p>
          <p className="muted">Se non conosci la risposta scegli «{DONT_KNOW}»: tirare a indovinare rende il risultato meno affidabile.</p>
          <button className="button" onClick={() => setStarted(true)}>Inizia il test</button>
        </>
      )}
      <p role="status">{error}</p>
    </Page>
  );
}
