// Shadowing: una frase alla volta, si ripete dopo la voce. Nessuna valutazione.
import { useState } from 'react';
import { markActivity } from '../../db/games.ts';
import { listening } from '../../engine/content.ts';
import type { Level } from '../../schema/content.ts';
import { AudioButton } from '../../ui/AudioButton.tsx';
import { Page } from '../../ui/components.tsx';

export function Shadowing({ level }: { level: Level }) {
  const set = listening('shadowing').items.find((s) => s.level === level)!;
  const [index, setIndex] = useState(0);
  const sentence = set.sentences[index];
  const last = index === set.sentences.length - 1;

  const next = () => {
    if (last) void markActivity();
    setIndex(index + 1);
  };

  return (
    <Page title="Shadowing" back="#/listening">
      <p className="muted">{set.level} · {set.title}</p>
      {sentence ? (
        <>
          {index === 0 && <p>{set.tip}</p>}
          <p className="muted">Frase {index + 1} di {set.sentences.length}</p>
          <p className="prompt" lang="en">{sentence.en}</p>
          <p className="muted">{sentence.it}</p>
          <AudioButton text={sentence.en} required />
          <p className="card">{sentence.focus}</p>
          <button className="button" onClick={next}>{last ? 'Ho finito' : 'Frase successiva'}</button>
          {index > 0 && <button className="button secondary" onClick={() => setIndex(index - 1)}>Frase precedente</button>}
        </>
      ) : (
        <>
          <p className="card">Serie completata.</p>
          <button className="button" onClick={() => setIndex(0)}>Ripeti</button>
          <a className="button secondary" href="#/listening">Torna indietro</a>
        </>
      )}
    </Page>
  );
}
