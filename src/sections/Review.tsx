// Ripasso del giorno: al massimo 15 schede in scadenza.
import { useEffect, useRef, useState } from 'react';
import { db, type Card, type Saved } from '../db/db.ts';
import { getQueue, rateCard, stateOf } from '../db/srs.ts';
import { findCardContent } from '../engine/content.ts';
import { exerciseQuestion, shuffle, type Question } from '../engine/games.ts';
import { intervals, ratingLabels, type Rating } from '../engine/srs.ts';
import type { Lesson, Word } from '../schema/content.ts';
import { AudioButton } from '../ui/AudioButton.tsx';
import { Page } from '../ui/components.tsx';
import { QuestionView } from '../ui/QuestionView.tsx';

interface Item { card: Card; practice: boolean }

const inDays = (d: number) => (d === 1 ? '1 giorno' : `${d} giorni`);

function Ratings({ item, onRate }: { item: Item; onRate: (r: Rating) => void }) {
  const [days] = useState(() => intervals(stateOf(item.card), new Date()));
  if (item.practice) {
    return (
      <div className="ratings">
        <button className="button secondary" onClick={() => onRate(1)}>Di nuovo</button>
        <button className="button" onClick={() => onRate(3)}>Ora la so</button>
      </div>
    );
  }
  return (
    <>
      <p className="muted">Quanto è stato facile ricordare?</p>
      <div className="ratings">
        {([1, 2, 3, 4] as const).map((r) => (
          <button key={r} className="button secondary" onClick={() => onRate(r)}>
            <span>{ratingLabels[r]}<small>{inDays(days[r])}</small></span>
          </button>
        ))}
      </div>
    </>
  );
}

function WordCard({ word, item, onRate }: { word: Word; item: Item; onRate: (r: Rating) => void }) {
  const [shown, setShown] = useState(false);
  // Dopo due ripassi si chiede di produrre la parola inglese.
  const toEnglish = stateOf(item.card).reps >= 2;
  const example = word.examples[0]!;
  return (
    <>
      <p className="muted">{toEnglish ? 'Come si dice in inglese?' : 'Che cosa significa?'}</p>
      <p className="prompt" lang={toEnglish ? 'it' : 'en'}>{toEnglish ? word.it : word.en}</p>
      {shown ? (
        <>
          <div className="card" role="status">
            <strong lang="en">{word.en}</strong> <span className="muted">{word.ipa}</span>
            <div>{word.it}</div>
            <div lang="en">{example.en}</div>
            <div className="muted">{example.it}</div>
            <AudioButton text={word.en} />
          </div>
          <Ratings item={item} onRate={onRate} />
        </>
      ) : (
        <button className="button" onClick={() => setShown(true)}>Mostra la risposta</button>
      )}
    </>
  );
}

function SavedCard({ saved, item, onRate }: { saved: Saved; item: Item; onRate: (r: Rating) => void }) {
  const [shown, setShown] = useState(false);
  const toEnglish = stateOf(item.card).reps >= 2;
  return (
    <>
      <p className="muted">Da Imparare · {toEnglish ? 'come si dice in inglese?' : 'che cosa significa?'}</p>
      <p className="prompt" lang={toEnglish ? 'it' : 'en'}>{toEnglish ? saved.it : saved.en}</p>
      {shown ? (
        <>
          <div className="card" role="status">
            <strong lang="en">{saved.en}</strong>
            <div>{saved.it}</div>
            {saved.context && <div lang="en">{saved.context}</div>}
            {saved.contextIt && <div className="muted">{saved.contextIt}</div>}
            <AudioButton text={saved.en} voice={saved.voice} />
          </div>
          <Ratings item={item} onRate={onRate} />
        </>
      ) : (
        <button className="button" onClick={() => setShown(true)}>Mostra la risposta</button>
      )}
    </>
  );
}

function ruleQuestion(lesson: Lesson): Question {
  const exercise = shuffle(lesson.exercises)[0];
  if (exercise) return exerciseQuestion(exercise, lesson.level);
  const example = shuffle(lesson.examples)[0]!;
  return { key: lesson.id, level: lesson.level, kind: 'write', instruction: 'Traduci in inglese', prompt: example.it, answers: [example.en], canOverride: true };
}

function RuleCard({ lesson, item, onRate }: { lesson: Lesson; item: Item; onRate: (r: Rating) => void }) {
  const [question] = useState(() => ruleQuestion(lesson));
  return (
    <>
      <p className="muted">Regola: <a href={`#/grammar/${lesson.id}`}>{lesson.title}</a></p>
      <QuestionView question={question} actions={() => <Ratings item={item} onRate={onRate} />} />
    </>
  );
}

export function Review() {
  const [queue, setQueue] = useState<Item[]>();
  const [position, setPosition] = useState(0);
  const [saved, setSaved] = useState(new Map<string, Saved>());
  const [error, setError] = useState('');
  const busy = useRef(false);

  useEffect(() => {
    let active = true;
    void (async () => {
      const own = new Map((await db.saved.toArray()).map((s) => [s.id, s]));
      const cards = await getQueue((id) => own.has(id) || findCardContent(id) !== undefined);
      if (!active) return;
      setSaved(own);
      setQueue(cards.map((card) => ({ card, practice: false })));
    })();
    return () => { active = false; };
  }, []);

  if (!queue) return null;
  const item = queue[position];

  async function rate(current: Item, rating: Rating) {
    if (busy.current) return;
    busy.current = true;
    try {
      if (!current.practice) await rateCard(current.card.id, rating);
      // «Di nuovo»: la scheda torna in fondo, solo come esercizio (la scadenza è già fissata).
      if (rating === 1) setQueue((q) => [...q!, { card: current.card, practice: true }]);
      setPosition((p) => p + 1);
      setError('');
    } catch {
      setError('Errore nel salvataggio. Riprova.');
    } finally {
      busy.current = false;
    }
  }

  if (!item) {
    return (
      <Page title="Ripasso del giorno" back="#/game">
        <p className="card">
          {position === 0 ? 'Niente da ripassare per oggi. Completa una lezione, aggiungi parole al ripasso o salvane dalle letture.' : 'Ripasso finito. A domani!'}
        </p>
        <a className="button secondary" href="#/">Torna alla Home</a>
      </Page>
    );
  }

  const content = findCardContent(item.card.id);
  const own = saved.get(item.card.id);
  const onRate = (r: Rating) => void rate(item, r);
  return (
    <Page title="Ripasso del giorno" back="#/game">
      <p className="muted">Scheda {position + 1} di {queue.length}{item.practice && ' · di nuovo'}</p>
      {own && <SavedCard key={position} saved={own} item={item} onRate={onRate} />}
      {content?.type === 'word' && <WordCard key={position} word={content.word} item={item} onRate={onRate} />}
      {content?.type === 'lesson' && <RuleCard key={position} lesson={content.lesson} item={item} onRate={onRate} />}
      <p role="status">{error}</p>
    </Page>
  );
}
