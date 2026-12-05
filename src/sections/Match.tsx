import { useEffect, useRef, useState } from 'react';
import { shuffle, type Pair } from '../engine/games.ts';
import { useCountdown } from '../ui/useCountdown.ts';

/** Abbina inglese e italiano. Contano le coppie trovate al primo tentativo. */
export function Match({ pairs, seconds, onFinish }: { pairs: Pair[]; seconds?: number; onFinish: (correct: number) => void }) {
  const [right] = useState(() => shuffle(pairs));
  const [selected, setSelected] = useState<string>();
  const [found, setFound] = useState<string[]>([]);
  const [message, setMessage] = useState('Tocca una parola inglese, poi la traduzione.');
  const missed = useRef(new Set<string>());
  const finished = useRef(false);
  const left = useCountdown(seconds, found.length < pairs.length);

  useEffect(() => {
    if (finished.current || (found.length < pairs.length && left !== 0)) return;
    finished.current = true;
    onFinish(found.filter((id) => !missed.current.has(id)).length);
  }, [found, left, pairs.length, onFinish]);

  const choose = (id: string) => {
    if (!selected) return;
    if (id === selected) {
      setFound([...found, id]);
      setMessage('✓ Corretto');
    } else {
      missed.current.add(selected);
      setMessage('✗ Sbagliato, riprova');
    }
    setSelected(undefined);
  };

  const button = (pair: Pair, text: string, pressed: boolean, onClick: () => void, lang: string) => {
    const done = found.includes(pair.id);
    return (
      <button key={pair.id} lang={lang} className={`option${done ? ' right' : ''}`} disabled={done} aria-pressed={pressed} onClick={onClick}>
        {done ? '✓ ' : ''}{text}
      </button>
    );
  };

  return (
    <>
      {seconds !== undefined && <p className="muted timer">Tempo: {left} s</p>}
      <p role="status" className="muted">{message}</p>
      <div className="columns">
        <div>{pairs.map((p) => button(p, p.en, selected === p.id, () => setSelected(p.id), 'en'))}</div>
        <div>{right.map((p) => button(p, p.it, false, () => choose(p.id), 'it'))}</div>
      </div>
    </>
  );
}
