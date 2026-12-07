// Coppie minime: spiegazione del suono, ascolto libero delle coppie e allenamento.
import { useState } from 'react';
import { listening } from '../../engine/content.ts';
import { shuffle } from '../../engine/games.ts';
import { AudioButton } from '../../ui/AudioButton.tsx';
import { Page, Row } from '../../ui/components.tsx';
import { Repeatable, type Item } from './Exercises.tsx';

export function Pairs({ unitId }: { unitId?: string }) {
  const units = listening('minimal-pair').units;
  const unit = units.find((u) => u.id === unitId);
  const [training, setTraining] = useState(false);

  if (!unit) {
    return (
      <Page title="Coppie minime" back="#/listening">
        <p className="muted">Parole che differiscono per un solo suono.</p>
        {units.map((u) => <Row key={u.id} href={`#/listening/pairs/${u.id}`} title={u.title} detail={u.level} />)}
      </Page>
    );
  }

  const build = (): Item[] =>
    Array.from({ length: 10 }, (_, n) => {
      const pair = unit.pairs[Math.floor(Math.random() * unit.pairs.length)]!;
      const heard = pair[Math.random() < 0.5 ? 0 : 1];
      return {
        id: `${unit.id}-${n}`,
        say: heard.en,
        question: 'Quale parola hai sentito?',
        options: shuffle(pair.map((w) => w.en)),
        optionLang: 'en' as const,
        answers: [heard.en],
        reveal: (
          <>
            {pair.map((w) => (
              <div key={w.en}>
                <strong lang="en">{w.en}</strong> {w.ipa} <span className="muted">{w.it}</span>
                <AudioButton text={w.en} />
              </div>
            ))}
          </>
        ),
      };
    });

  if (training) return <Repeatable title={unit.title} back={`#/listening/pairs/${unit.id}`} build={build} />;

  return (
    <Page title={unit.title} back="#/listening/pairs">
      <p>{unit.tip}</p>
      <button className="button" onClick={() => setTraining(true)}>Allenati (10 domande)</button>
      <h2>Ascolta le differenze</h2>
      {unit.pairs.map((pair) => (
        <div className="card columns" key={pair[0].en + pair[1].en}>
          {pair.map((w) => (
            <div key={w.en}>
              <strong lang="en">{w.en}</strong>
              <div className="muted">{w.ipa} · {w.it}</div>
              <AudioButton text={w.en} />
            </div>
          ))}
        </div>
      ))}
    </Page>
  );
}
