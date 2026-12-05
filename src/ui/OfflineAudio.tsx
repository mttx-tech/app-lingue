import { useEffect, useState } from 'react';
import { availableKeys, cachedCount, downloadAll } from '../engine/audioFiles.ts';

/** Sezione di Progressi: salva l'audio sul dispositivo per usarlo senza rete. */
export function OfflineAudio() {
  const [total, setTotal] = useState<number>();
  const [saved, setSaved] = useState(0);
  const [progress, setProgress] = useState<[number, number]>();
  const [message, setMessage] = useState('');

  const refresh = async () => {
    setTotal((await availableKeys()).size);
    setSaved(await cachedCount());
  };
  useEffect(() => {
    void refresh();
  }, []);

  if (total === undefined || total === 0) return null; // audio non ancora generato

  async function start() {
    setMessage('');
    setProgress([0, total!]);
    try {
      const failed = await downloadAll((done, all) => setProgress([done, all]));
      const used = (await navigator.storage?.estimate?.())?.usage;
      setMessage(
        failed
          ? `${failed} file non scaricati: controlla la connessione e riprova.`
          : `Audio salvato sul dispositivo${used ? ` (spazio usato dall'app: circa ${(used / 1024 / 1024).toFixed(0)} MB)` : ''}.`,
      );
    } catch {
      setMessage('Errore durante il salvataggio. Riprova.');
    }
    setProgress(undefined);
    await refresh();
  }

  return (
    <>
      <h2>Audio offline</h2>
      <p className="muted">
        {saved} file su {total} sono salvati su questo dispositivo. Gli altri si salvano al primo ascolto; per usarli tutti senza rete scaricali ora, con il Wi-Fi.
      </p>
      <button className="button" disabled={!!progress || saved >= total} onClick={() => void start()}>
        {progress ? `Scarico… ${progress[0]} / ${progress[1]}` : saved >= total ? '✓ Tutto l’audio è salvato' : 'Scarica tutto l’audio'}
      </button>
      <p role="status">{message}</p>
    </>
  );
}
