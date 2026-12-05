import { useEffect, useState, type ChangeEvent } from 'react';
import { exportBackup, parseBackup, restoreBackup } from '../db/backup.ts';
import { setTheme, type Theme } from '../db/progress.ts';
import { syncCards } from '../db/srs.ts';
import { lessons } from '../engine/content.ts';
import { Page } from '../ui/components.tsx';
import { OfflineAudio } from '../ui/OfflineAudio.tsx';
import type { Summary } from './Home.tsx';

async function download() {
  const blob = new Blob([JSON.stringify(await exportBackup(), null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `app-lingue-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

const themes: [Theme, string][] = [['system', 'Automatico'], ['light', 'Chiaro'], ['dark', 'Scuro']];

export function Progress({ summary, theme }: { summary: Summary; theme: Theme }) {
  const [message, setMessage] = useState('');
  const [persisted, setPersisted] = useState<boolean>();

  useEffect(() => {
    void navigator.storage?.persisted?.().then(setPersisted);
  }, []);

  async function onImport(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    let backup;
    try {
      backup = parseBackup(await file.text());
    } catch {
      setMessage('Errore: il file non è un backup valido. Nessun dato è cambiato.');
      return;
    }
    const date = new Date(backup.exportedAt).toLocaleString('it-IT');
    if (!window.confirm(`Sostituire i progressi di questo dispositivo con il backup del ${date}?`)) return;
    try {
      await restoreBackup(backup);
      await syncCards();
      setMessage('Backup importato correttamente.');
    } catch {
      setMessage('Errore durante l’importazione. Nessun dato è cambiato.');
    }
  }

  return (
    <Page title="Progressi" back="#/">
      <div className="stats">
        <div className="card"><strong>{summary.streak}</strong><span className="muted">giorni di fila</span></div>
        <div className="card"><strong>{summary.completed.size} / {lessons.length}</strong><span className="muted">lezioni completate</span></div>
        <div className="card"><strong>{summary.xp}</strong><span className="muted">punti (XP)</span></div>
        <div className="card"><strong>{summary.reviews}</strong><span className="muted">ripassi fatti</span></div>
      </div>

      <h2>Livello di partenza</h2>
      <p className="muted">
        {!summary.placement
          ? 'Test di piazzamento non ancora fatto.'
          : summary.placement.skipped
            ? 'A1 (test non fatto).'
            : `${summary.placement.start}, dal test del ${new Date(summary.placement.at).toLocaleDateString('it-IT')}.`}
      </p>
      <a className="button secondary" href="#/placement">
        {summary.placement && !summary.placement.skipped ? 'Rifai il test di piazzamento' : 'Fai il test di piazzamento'}
      </a>

      <OfflineAudio />

      <h2>Backup</h2>
      <p className="muted">I progressi restano solo su questo dispositivo. Per passarli tra PC e telefono, esporta il file e importalo sull’altro.</p>
      <button className="button" onClick={() => void download()}>Esporta backup</button>
      <label className="button secondary">
        Importa backup
        <input type="file" accept="application/json,.json" onChange={(e) => void onImport(e)} />
      </label>
      <p role="status">{message}</p>
      {persisted !== undefined && (
        <p className="muted">
          Spazio persistente: {persisted ? 'attivo.' : 'non garantito dal browser (installa l’app ed esporta ogni tanto un backup).'}
        </p>
      )}

      <h2>Tema</h2>
      <div className="segmented">
        {themes.map(([value, label]) => (
          <button key={value} aria-pressed={theme === value} onClick={() => void setTheme(value)}>{label}</button>
        ))}
      </div>
    </Page>
  );
}
