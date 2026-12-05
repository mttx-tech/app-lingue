import type { getSummary } from '../db/progress.ts';
import { skipPlacement } from '../db/placement.ts';
import { lessons } from '../engine/content.ts';
import { levelIndex } from '../engine/placement.ts';
import { Page, Row } from '../ui/components.tsx';

export type Summary = Awaited<ReturnType<typeof getSummary>>;

export function Home({ summary }: { summary: Summary }) {
  const start = summary.placement?.start ?? 'A1';
  const open = lessons.filter((l) => !summary.completed.has(l.id));
  // Prima lezione non completata dal livello di partenza in su; se non c'è, la prima rimasta.
  const next = open.find((l) => levelIndex(l.level) >= levelIndex(start)) ?? open[0];
  return (
    <Page title="Inglese">
      <p className="muted">15 minuti al giorno. Prima la regola, poi l’allenamento.</p>
      {!summary.placement && (
        <div className="card">
          <strong>Da dove parto?</strong>
          <p className="muted">Un test di 20 domande (circa 5 minuti) suggerisce il livello da cui iniziare.</p>
          <a className="button" href="#/placement">Fai il test di piazzamento</a>
          <button className="button secondary" onClick={() => void skipPlacement()}>Parto da A1</button>
        </div>
      )}
      <div className="stats">
        <div className="card"><strong>{summary.streak}</strong><span className="muted">giorni di fila</span></div>
        <div className="card"><strong>{summary.due}</strong><span className="muted">schede da ripassare</span></div>
      </div>
      <h2>Oggi</h2>
      <Row href="#/game/review" title="Ripasso del giorno" detail={summary.due === 1 ? '1 scheda' : `${summary.due} schede`} />
      <h2>Continua</h2>
      {next ? (
        <Row href={`#/grammar/${next.id}`} title={next.title} detail={`${next.level} · circa 5 min`} />
      ) : (
        <p className="card">Hai completato tutte le lezioni disponibili.</p>
      )}
      <h2>I tuoi risultati</h2>
      <Row href="#/progress" title="Progressi e backup" detail="→" />
    </Page>
  );
}
