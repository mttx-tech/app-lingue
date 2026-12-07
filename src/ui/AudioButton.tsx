import { useEffect, useRef, useState } from 'react';
import { audioKey } from '../engine/audio.ts';
import { audioUrl, availableKeys } from '../engine/audioFiles.ts';
import { course } from '../engine/content.ts';

/** Indirizzo dell'mp3 di un testo: `undefined` mentre lo cerca, `null` se non è stato generato. */
export function useAudioUrl(text: string, voice: string = course.tts.voice): string | null | undefined {
  const [url, setUrl] = useState<string | null>();
  useEffect(() => {
    let active = true;
    setUrl(undefined);
    void Promise.all([audioKey(voice, text), availableKeys()]).then(([key, keys]) => {
      if (active) setUrl(keys.has(key) ? audioUrl(key) : null);
    });
    return () => {
      active = false;
    };
  }, [text, voice]);
  return url;
}

interface Props {
  text: string;
  voice?: string;
  /** Nome per i lettori di schermo quando il testo non va rivelato. */
  name?: string;
  /** Mostra un avviso se l'mp3 manca (negli esercizi di ascolto è indispensabile). */
  required?: boolean;
}

/** Ascolta un testo inglese a velocità normale o lenta (0.75×). */
export function AudioButton({ text, voice, name, required }: Props) {
  const url = useAudioUrl(text, voice);
  const [error, setError] = useState(false);
  const player = useRef<HTMLAudioElement | undefined>(undefined);

  useEffect(() => {
    setError(false);
    return () => player.current?.pause();
  }, [url]);

  if (url === null && required) return <p className="muted">Audio non ancora generato per questo esercizio.</p>;
  if (!url) return null;

  const play = (rate: number) => {
    player.current?.pause();
    const audio = new Audio(url);
    audio.playbackRate = rate;
    audio.preservesPitch = true; // la voce non diventa più grave quando rallenta
    player.current = audio;
    setError(false);
    audio.play().catch(() => setError(true));
  };

  return (
    <span className="audio">
      <button type="button" className="audio-button" aria-label={`Ascolta: ${name ?? text}`} onClick={() => play(1)}>
        ▶ Ascolta
      </button>
      <button type="button" className="audio-button" aria-label={`Ascolta lentamente: ${name ?? text}`} onClick={() => play(0.75)}>
        Lento
      </button>
      {error && <span role="status" className="muted"> Audio non disponibile ora.</span>}
    </span>
  );
}
