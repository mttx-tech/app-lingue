import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db.ts';
import { addCard, removeCardIfNew } from '../db/srs.ts';
import { course, findWord, wordsByTopic } from '../engine/content.ts';
import { levels } from '../schema/content.ts';
import { AudioButton } from '../ui/AudioButton.tsx';
import { Page, Row } from '../ui/components.tsx';

function ReviewButton({ id }: { id: string }) {
  const state = useLiveQuery(
    async () => ({ added: !!(await db.cards.get(id)), reviewed: (await db.reviewLog.where('cardId').equals(id).count()) > 0 }),
    [id],
  );
  if (!state) return null;
  if (!state.added) return <button className="button" onClick={() => void addCard(id)}>Aggiungi al ripasso</button>;
  if (state.reviewed) return <p className="card">✓ Nel ripasso</p>;
  return <button className="button secondary" onClick={() => void removeCardIfNew(id)}>✓ Nel ripasso (tocca per togliere)</button>;
}

/** Il parametro è l'id di un argomento ('food') oppure di una parola ('en.food.check'). */
export function Vocab({ param }: { param?: string }) {
  const word = param ? findWord(param) : undefined;
  if (word) {
    return (
      <Page title={word.en} back={`#/vocab/${word.id.split('.')[1]}`}>
        <p className="muted">{word.ipa} · {word.pos} · {word.level}</p>
        <p className="card">{word.it}</p>
        <AudioButton text={word.en} />
        <h2>Esempi</h2>
        {word.examples.map((e) => (
          <div className="card" key={e.en}><div lang="en">{e.en}</div><div className="muted">{e.it}</div><AudioButton text={e.en} /></div>
        ))}
        {word.notes && <><h2>Note</h2><p>{word.notes}</p></>}
        <ReviewButton key={word.id} id={word.id} />
      </Page>
    );
  }

  const topic = course.topics.find((t) => t.id === param);
  if (topic) {
    const words = wordsByTopic(topic.id);
    return (
      <Page title={topic.title} back="#/vocab">
        {levels.map((level) => {
          const items = words.filter((w) => w.level === level);
          if (items.length === 0) return null;
          return (
            <section key={level}>
              <h2>{level} <span className="muted">· {items.length === 1 ? '1 parola' : `${items.length} parole`}</span></h2>
              {items.map((w) => <Row key={w.id} href={`#/vocab/${w.id}`} title={w.en} detail={w.it} />)}
              <button className="button secondary" onClick={() => void Promise.all(items.map((w) => addCard(w.id)))}>
                Aggiungi le {level} al ripasso
              </button>
            </section>
          );
        })}
        {words.length === 0 && <p className="muted">Nessuna parola per ora (step 7).</p>}
      </Page>
    );
  }

  return (
    <Page title="Vocabolario">
      {course.topics.map((t) => {
        const count = wordsByTopic(t.id).length;
        return <Row key={t.id} href={`#/vocab/${t.id}`} title={t.title} detail={count === 1 ? '1 parola' : `${count} parole`} />;
      })}
    </Page>
  );
}
