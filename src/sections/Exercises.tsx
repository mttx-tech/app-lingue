import { useState } from 'react';
import { completeLesson } from '../db/progress.ts';
import { exerciseQuestion } from '../engine/games.ts';
import type { Lesson } from '../schema/content.ts';
import { Page } from '../ui/components.tsx';
import { Quiz } from '../ui/Quiz.tsx';

/** Gli esercizi di una lezione, nell'ordine del file, senza tempo. */
export function Exercises({ lesson, done }: { lesson: Lesson; done: boolean }) {
  const [questions] = useState(() => lesson.exercises.map((e) => exerciseQuestion(e, lesson.level)));
  const [correct, setCorrect] = useState<number>();
  const back = `#/grammar/${lesson.id}`;
  return (
    <Page title={`Esercizi: ${lesson.title}`} back={back}>
      {correct === undefined ? (
        <Quiz questions={questions} onFinish={setCorrect} />
      ) : (
        <>
          <p className="card">Risposte giuste: <strong>{correct} / {questions.length}</strong></p>
          {done ? (
            <p className="card">✓ Lezione completata</p>
          ) : (
            <button className="button" onClick={() => void completeLesson(lesson.id)}>Segna come completata</button>
          )}
          <a className="button secondary" href={back}>Rileggi la regola</a>
        </>
      )}
    </Page>
  );
}
