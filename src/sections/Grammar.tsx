import { completeLesson, uncompleteLesson } from '../db/progress.ts';
import { lessons } from '../engine/content.ts';
import { nextLesson } from '../engine/placement.ts';
import { levels, type Level } from '../schema/content.ts';
import { AudioButton } from '../ui/AudioButton.tsx';
import { Marked, Page, Row } from '../ui/components.tsx';
import { Exercises } from './Exercises.tsx';

/** Tendine aperte o chiuse a mano: restano così tornando da una lezione, fino alla chiusura dell'app. */
const toggled = new Map<Level, boolean>();

export function Grammar({ lessonId, view, completed, start }: { lessonId?: string; view?: string; completed: Set<string>; start?: Level }) {
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) {
    const studying = nextLesson(lessons, completed, start)?.level;
    return (
      <Page title="Grammatica">
        {levels.map((level) => {
          const items = lessons.filter((l) => l.level === level);
          if (items.length === 0) return null;
          const done = items.filter((l) => completed.has(l.id)).length;
          return (
            <details className="level" key={level} open={toggled.get(level) ?? level === studying}>
              <summary className="card" onClick={(e) => toggled.set(level, !(e.currentTarget.parentElement as HTMLDetailsElement).open)}>
                <h2>{level}</h2>
                <span className="muted">{done}/{items.length} completate</span>
              </summary>
              {items.map((l) => (
                <Row key={l.id} href={`#/grammar/${l.id}`} title={l.title} detail={completed.has(l.id) ? '✓ completata' : undefined} />
              ))}
            </details>
          );
        })}
      </Page>
    );
  }
  const done = completed.has(lesson.id);
  if (view === 'exercises' && lesson.exercises.length > 0) return <Exercises key={lesson.id} lesson={lesson} done={done} />;
  return (
    <Page title={lesson.title} back="#/grammar">
      <p className="muted">Livello {lesson.level} · circa 5 minuti</p>
      {lesson.rule.split('\n\n').map((p) => <p key={p}><Marked text={p} /></p>)}
      <div className="scroll">
        <table>
          <thead><tr>{lesson.table.headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {lesson.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
      <h2>Esempi</h2>
      {lesson.examples.map((e) => (
        <div className="card" key={e.en}><div lang="en">{e.en}</div><div className="muted">{e.it}</div><AudioButton text={e.en} /></div>
      ))}
      <h2>Errori tipici</h2>
      {lesson.commonMistakes.map((m) => (
        <div className="card" key={m.wrong}>
          <div className="wrong">Sbagliato: <span lang="en">{m.wrong}</span></div>
          <div className="right">Corretto: <span lang="en">{m.right}</span></div>
          <div className="muted">{m.why}</div>
        </div>
      ))}
      {lesson.exercises.length > 0 && (
        <a className="button" href={`#/grammar/${lesson.id}/exercises`}>Fai gli esercizi ({lesson.exercises.length})</a>
      )}
      <button className="button secondary" onClick={() => (done ? uncompleteLesson : completeLesson)(lesson.id)}>
        {done ? '✓ Completata (tocca per annullare)' : 'Segna come completata'}
      </button>
    </Page>
  );
}
