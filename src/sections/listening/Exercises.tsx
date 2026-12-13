// Ascolta e scegli, dettato, e la sequenza di domande usata anche dalle coppie minime.
import { useState, type FormEvent, type ReactNode } from 'react';
import { markActivity } from '../../db/games.ts';
import { isCorrect } from '../../engine/answers.ts';
import { listening } from '../../engine/content.ts';
import { shuffle } from '../../engine/games.ts';
import type { Level } from '../../schema/content.ts';
import { AudioButton } from '../../ui/AudioButton.tsx';
import { Page } from '../../ui/components.tsx';

export interface Item {
  id: string;
  /** Testo che si sente (non mostrato prima della risposta). */
  say: string;
  question: string;
  /** Con le opzioni è una scelta multipla; senza, si scrive. */
  options?: string[];
  optionLang?: 'en' | 'it';
  answers: string[];
  reveal: ReactNode;
}

function Question({ item, last, onNext }: { item: Item; last: boolean; onNext: (ok: boolean) => void }) {
  const [result, setResult] = useState<boolean>();
  const [text, setText] = useState('');
  const [picked, setPicked] = useState('');
  const answered = result !== undefined;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim() && !answered) setResult(isCorrect(text, item.answers));
  };
  return (
    <>
      <p className="muted">{item.question}</p>
      <AudioButton text={item.say} name="la frase dell’esercizio" required />
      {item.options?.map((option) => (
        <button
          key={option}
          lang={item.optionLang}
          className={`option${answered && item.answers.includes(option) ? ' right' : option === picked ? ' wrong' : ''}`}
          disabled={answered}
          onClick={() => {
            setPicked(option);
            setResult(item.answers.includes(option));
          }}
        >
          {option}
          {option === picked && !item.answers.includes(option) && <span className="yours"> ✗ la tua risposta</span>}
        </button>
      ))}
      {!item.options && (
        <form onSubmit={submit}>
          <input
            className="field"
            lang="en"
            aria-label="Scrivi quello che senti"
            value={text}
            onChange={(e) => setText(e.target.value)}
            readOnly={answered}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
          {!answered && <button className="button" disabled={!text.trim()}>Controlla</button>}
        </form>
      )}
      {answered && (
        <>
          <div className={`feedback ${result ? 'right' : 'wrong'}`} role="status">
            <strong>{result ? '✓ Corretto' : '✗ Sbagliato'}</strong>
          </div>
          <div className="card">{item.reveal}</div>
          <button className="button" onClick={() => onNext(result)}>{last ? 'Vedi il risultato' : 'Avanti'}</button>
        </>
      )}
    </>
  );
}

export function Run({ title, back, items, onAgain }: { title: string; back: string; items: Item[]; onAgain: () => void }) {
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const item = items[index];
  const next = (ok: boolean) => {
    if (ok) setCorrect((c) => c + 1);
    if (index === items.length - 1) void markActivity();
    setIndex(index + 1);
  };
  return (
    <Page title={title} back={back}>
      {item ? (
        <>
          <p className="muted">Domanda {index + 1} di {items.length}</p>
          <Question key={index} item={item} last={index === items.length - 1} onNext={next} />
        </>
      ) : (
        <>
          <p className="card">Risposte giuste: <strong>{correct} / {items.length}</strong></p>
          <button className="button" onClick={onAgain}>Ripeti</button>
          <a className="button secondary" href={back}>Torna indietro</a>
        </>
      )}
    </Page>
  );
}

/** Rimonta la sequenza (con nuovo ordine) quando si preme «Ripeti». */
export function Repeatable({ title, back, build }: { title: string; back: string; build: () => Item[] }) {
  const [round, setRound] = useState({ n: 0, items: build() });
  return <Run key={round.n} title={title} back={back} items={round.items} onAgain={() => setRound({ n: round.n + 1, items: build() })} />;
}

export const PickMeaning = ({ level }: { level: Level }) => (
  <Repeatable
    title="Ascolta e scegli"
    back="#/listening"
    build={() =>
      shuffle(listening('pick-meaning').items.filter((i) => i.level === level)).slice(0, 8).map((i) => ({
        id: i.id,
        say: i.en,
        question: i.mode === 'heard' ? 'Quale frase hai sentito?' : 'Che cosa significa?',
        options: shuffle(i.options),
        optionLang: i.mode === 'heard' ? 'en' : 'it',
        answers: [i.answer],
        reveal: <><div lang="en">{i.en}</div><div className="muted">{i.it}</div></>,
      }))
    }
  />
);

export const Dictation = ({ level }: { level: Level }) => (
  <Repeatable
    title="Dettato"
    back="#/listening"
    build={() =>
      shuffle(listening('dictation').items.filter((i) => i.level === level)).slice(0, 6).map((i) => ({
        id: i.id,
        say: i.en,
        question: 'Scrivi quello che senti (maiuscole e punteggiatura non contano).',
        answers: [i.en, ...(i.alt ?? [])],
        reveal: <><div lang="en">{i.en}</div><div className="muted">{i.it}</div></>,
      }))
    }
  />
);
