import { useRef, useState } from 'react';
import type { Question } from '../engine/games.ts';
import { QuestionView } from './QuestionView.tsx';

/** Sequenza di domande; alla fine restituisce il numero di risposte giuste. */
export function Quiz({ questions, seconds, onFinish }: { questions: Question[]; seconds?: number; onFinish: (correct: number, results: boolean[]) => void }) {
  const [index, setIndex] = useState(0);
  const correct = useRef(0);
  const results = useRef<boolean[]>([]);
  const finished = useRef(false);
  const question = questions[index]!;
  const last = index === questions.length - 1;

  const next = (ok: boolean) => {
    if (finished.current) return;
    if (ok) correct.current++;
    results.current.push(ok);
    if (last) {
      finished.current = true;
      onFinish(correct.current, results.current);
    } else setIndex(index + 1);
  };

  return (
    <>
      <p className="muted">Domanda {index + 1} di {questions.length}</p>
      <QuestionView
        key={`${index}-${question.key}`}
        question={question}
        seconds={seconds}
        actions={(ok) => <button className="button" onClick={() => next(ok)}>{last ? 'Vedi il risultato' : 'Avanti'}</button>}
      />
    </>
  );
}
