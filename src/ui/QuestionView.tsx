// Una domanda: scelta multipla, risposta scritta o parole da riordinare.
// Va montata con una `key` diversa per ogni domanda.
import { useState, type FormEvent, type ReactNode } from 'react';
import { isCorrect } from '../engine/answers.ts';
import type { Question } from '../engine/games.ts';
import { useCountdown } from './useCountdown.ts';

interface Props {
  question: Question;
  seconds?: number;
  /** Pulsanti mostrati dopo la risposta. */
  actions: (correct: boolean) => ReactNode;
}

export function QuestionView({ question, seconds, actions }: Props) {
  const [given, setResult] = useState<boolean>();
  const [text, setText] = useState('');
  const [chosen, setChosen] = useState<number[]>([]);
  const [hint, setHint] = useState(false);
  const [picked, setPicked] = useState('');
  const left = useCountdown(seconds, given === undefined);
  const timedOut = given === undefined && left === 0;
  const result = timedOut ? false : given;
  const answered = result !== undefined;

  const answer = (value: string) => {
    if (!answered) setResult(isCorrect(value, question.answers));
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim()) answer(text);
  };
  const tiles = question.tiles ?? [];

  return (
    <div>
      {seconds !== undefined && <p className="muted timer">Tempo: {left} s</p>}
      <p className="muted">{question.instruction}</p>
      {question.prompt && <p className="prompt">{question.prompt}</p>}

      {question.kind === 'choice' &&
        question.options!.map((option) => (
          <button
            key={option}
            lang="en"
            className={`option${answered && isCorrect(option, question.answers) ? ' right' : option === picked ? ' wrong' : ''}`}
            disabled={answered}
            onClick={() => {
              setPicked(option);
              answer(option);
            }}
          >
            {option}
            {answered && option === picked && !isCorrect(option, question.answers) && <span className="yours"> ✗ la tua risposta</span>}
          </button>
        ))}

      {question.kind === 'write' && (
        <form onSubmit={submit}>
          <input
            className="field"
            lang="en"
            aria-label="La tua risposta"
            value={text}
            onChange={(e) => setText(e.target.value)}
            readOnly={answered}
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
          {!answered && <button className="button" disabled={!text.trim()}>Controlla</button>}
        </form>
      )}

      {question.kind === 'tiles' && (
        <>
          <div className="tiles answer" lang="en" aria-label="La tua frase">
            {chosen.map((i) => (
              <button key={i} className="tile" disabled={answered} onClick={() => setChosen(chosen.filter((c) => c !== i))}>
                {tiles[i]}
              </button>
            ))}
          </div>
          <div className="tiles" lang="en" aria-label="Parole disponibili">
            {tiles.map((word, i) =>
              chosen.includes(i) ? null : (
                <button key={i} className="tile" disabled={answered} onClick={() => setChosen([...chosen, i])}>
                  {word}
                </button>
              ),
            )}
          </div>
          {!answered && (
            <button className="button" disabled={chosen.length < tiles.length} onClick={() => answer(chosen.map((i) => tiles[i]).join(' '))}>
              Controlla
            </button>
          )}
        </>
      )}

      {!answered && question.hint && (
        hint ? <p className="muted">{question.hint}</p> : <button className="button secondary" onClick={() => setHint(true)}>Suggerimento</button>
      )}

      {answered && (
        <>
          <div className={`feedback ${result ? 'right' : 'wrong'}`} role="status">
            <strong>{result ? '✓ Corretto' : timedOut ? '✗ Tempo scaduto' : '✗ Sbagliato'}</strong>
            {!result && <div>Risposta: <span lang="en">{question.answers[0]}</span></div>}
          </div>
          {question.explanation && <p className="muted">{question.explanation}</p>}
          {!result && !timedOut && question.canOverride && (
            <button className="button secondary" onClick={() => setResult(true)}>La mia traduzione è valida: contala giusta</button>
          )}
          {actions(result)}
        </>
      )}
    </div>
  );
}
