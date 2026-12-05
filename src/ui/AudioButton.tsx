import { useEffect, useRef, useState } from 'react';
import { audioKey } from '../engine/audio.ts';
import { audioUrl, availableKeys } from '../engine/audioFiles.ts';
import { course } from '../engine/content.ts';

/** Ascolta un testo inglese a velocità normale o lenta (0.75×). Non compare se l'audio non esiste. */
export function AudioButton({ text }: { text: string }) {
  const [url, setUrl] = useState<string>();
  const [error, setError] = useState(false);
  const player = useRef<HTMLAudioElement | undefined>(undefined);

  useEffect(() => {
    let active = true;
    setError(false);
    void Promise.all([audioKey(course.tts.voice, text), availableKeys()]).then(([key, keys]) => {
      if (active) setUrl(keys.has(key) ? audioUrl(key) : undefined);
    });
    return () => {
      active = false;
      player.current?.pause();
    };
  }, [text]);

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
      <button type="button" className="audio-button" aria-label={`Ascolta: ${text}`} onClick={() => play(1)}>
        ▶ Ascolta
      </button>
      <button type="button" className="audio-button" aria-label={`Ascolta lentamente: ${text}`} onClick={() => play(0.75)}>
        Lento
      </button>
      {error && <span role="status" className="muted"> Audio non disponibile ora.</span>}
    </span>
  );
}
