// Dialogo: si ascolta tutto o battuta per battuta; testo e traduzione si mostrano su richiesta.
import { useEffect, useRef, useState } from 'react';
import { markActivity } from '../../db/games.ts';
import { audioKey } from '../../engine/audio.ts';
import { audioUrl, availableKeys } from '../../engine/audioFiles.ts';
import { course } from '../../engine/content.ts';
import { shuffle } from '../../engine/games.ts';
import type { ListeningFile } from '../../schema/content.ts';
import { AudioButton } from '../../ui/AudioButton.tsx';
import { Page } from '../../ui/components.tsx';

type Data = Extract<ListeningFile, { type: 'dialogue' }>['items'][number];

export function Dialogue({ dialogue }: { dialogue: Data }) {
  const voiceOf = (speaker: 'A' | 'B') => (speaker === dialogue.male ? course.tts.altVoice : course.tts.voice);
  const [urls, setUrls] = useState<string[] | null>();
  const [playing, setPlaying] = useState<number>();
  const [showText, setShowText] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [questions] = useState(() => dialogue.questions.map((q) => ({ ...q, options: shuffle(q.options) })));
  const [chosen, setChosen] = useState<Record<number, string>>({});
  const player = useRef<HTMLAudioElement | undefined>(undefined);

  useEffect(() => {
    let active = true;
    void (async () => {
      const keys = await availableKeys();
      const found = await Promise.all(dialogue.lines.map((l) => audioKey(voiceOf(l.speaker), l.en)));
      if (active) setUrls(found.every((k) => keys.has(k)) ? found.map(audioUrl) : null);
    })();
    return () => {
      active = false;
      player.current?.pause();
    };
  }, [dialogue]);

  function stop() {
    player.current?.pause();
    player.current = undefined;
    setPlaying(undefined);
  }

  /** Una battuta dopo l'altra. */
  function playFrom(index: number) {
    const url = urls?.[index];
    if (!url) return stop();
    player.current?.pause();
    const audio = new Audio(url);
    player.current = audio;
    setPlaying(index);
    audio.onended = () => {
      if (player.current === audio) playFrom(index + 1);
    };
    audio.play().catch(stop);
  }

  const answer = (index: number, option: string) => {
    const next = { ...chosen, [index]: option };
    setChosen(next);
    if (Object.keys(next).length === questions.length) void markActivity();
  };

  return (
    <Page title={dialogue.title} back="#/listening">
      <p>{dialogue.situation}</p>
      {urls === null && <p className="card">Audio non ancora generato per questo dialogo.</p>}
      {urls && (
        <button className="button" onClick={() => (playing === undefined ? playFrom(0) : stop())}>
          {playing === undefined ? '▶ Ascolta il dialogo' : '■ Ferma'}
        </button>
      )}
      <button className="button secondary" aria-pressed={showText} onClick={() => setShowText(!showText)}>
        {showText ? 'Nascondi il testo' : 'Mostra il testo'}
      </button>
      {showText && (
        <button className="button secondary" aria-pressed={showTranslation} onClick={() => setShowTranslation(!showTranslation)}>
          {showTranslation ? 'Nascondi la traduzione' : 'Mostra la traduzione'}
        </button>
      )}
      <h2>Battute</h2>
      {dialogue.lines.map((line, i) => (
        <div className={`card line${playing === i ? ' playing' : ''}`} key={i}>
          <strong>{dialogue.speakers[line.speaker]}</strong>
          {showText && <div lang="en">{line.en}</div>}
          {showText && showTranslation && <div className="muted">{line.it}</div>}
          <AudioButton text={line.en} voice={voiceOf(line.speaker)} name={`battuta ${i + 1}`} />
        </div>
      ))}
      <h2>Hai capito?</h2>
      {questions.map((q, i) => (
        <div key={q.prompt}>
          <p className="prompt">{q.prompt}</p>
          {q.options.map((option) => (
            <button
              key={option}
              className={`option${chosen[i] === undefined ? '' : option === q.answer ? ' right' : option === chosen[i] ? ' wrong' : ''}`}
              disabled={chosen[i] !== undefined}
              onClick={() => answer(i, option)}
            >
              {option}
              {option === chosen[i] && option !== q.answer && <span className="yours"> ✗ la tua risposta</span>}
            </button>
          ))}
          {chosen[i] !== undefined && (
            <p className={`feedback ${chosen[i] === q.answer ? 'right' : 'wrong'}`} role="status">
              {chosen[i] === q.answer ? '✓ Corretto' : `✗ Sbagliato. Risposta: ${q.answer}`}
            </p>
          )}
        </div>
      ))}
    </Page>
  );
}
