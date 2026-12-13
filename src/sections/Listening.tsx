// Sezione Ascolto: menu, scelta del livello e le cinque attività.
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { getPlacement } from '../db/placement.ts';
import { listening } from '../engine/content.ts';
import { levelIndex } from '../engine/placement.ts';
import { levels, type Level } from '../schema/content.ts';
import { Page, Row } from '../ui/components.tsx';
import { Dialogue } from './listening/Dialogue.tsx';
import { Dictation, PickMeaning } from './listening/Exercises.tsx';
import { Pairs } from './listening/Pairs.tsx';
import { Shadowing } from './listening/Shadowing.tsx';

/** Solo i livelli che hanno almeno un esercizio o un dialogo. */
const LEVELS: Level[] = levels.filter((level) =>
  (['pick-meaning', 'dictation', 'dialogue'] as const).some((type) => listening(type).items.some((i) => i.level === level)),
);

/** Livello scelto: ricordato finché l'app resta aperta; all'inizio quello del test di piazzamento. */
let chosen: Level | undefined;

function Menu() {
  const placement = useLiveQuery(async () => (await getPlacement()) ?? null);
  const [picked, setPicked] = useState(chosen);
  if (placement === undefined) return null;
  const start = placement?.start ?? 'A1';
  // Se il livello di partenza non ha ascolti, il più alto disponibile sotto di esso.
  const level = picked ?? LEVELS.filter((x) => levelIndex(x) <= levelIndex(start)).at(-1) ?? LEVELS[0]!;
  return (
    <Page title="Ascolto">
      <p className="muted">Ascolta quante volte vuoi, anche a velocità lenta.</p>
      <Row href="#/listening/pairs" title="Coppie minime" detail="suoni difficili" />
      <h2>Per livello</h2>
      <div className="segmented">
        {LEVELS.map((l) => (
          <button key={l} aria-pressed={l === level} onClick={() => setPicked((chosen = l))}>{l}</button>
        ))}
      </div>
      <Row href={`#/listening/pick/${level}`} title="Ascolta e scegli" detail={level} />
      <Row href={`#/listening/dictation/${level}`} title="Dettato" detail={level} />
      <Row href={`#/listening/shadowing/${level}`} title="Shadowing" detail="ripeti dopo la voce" />
      <h2>Dialoghi {level}</h2>
      {listening('dialogue').items.filter((d) => d.level === level).map((d) => (
        <Row key={d.id} href={`#/listening/dialogue/${d.id}`} title={d.title} detail="→" />
      ))}
    </Page>
  );
}

export function Listening({ activity, param }: { activity?: string; param?: string }) {
  const level = LEVELS.find((l) => l === param);
  const key = `${activity}/${param}`;
  if (activity === 'pairs') return <Pairs key={key} unitId={param} />;
  if (activity === 'pick' && level) return <PickMeaning key={key} level={level} />;
  if (activity === 'dictation' && level) return <Dictation key={key} level={level} />;
  if (activity === 'shadowing' && level) return <Shadowing key={key} level={level} />;
  const dialogue = activity === 'dialogue' && listening('dialogue').items.find((d) => d.id === param);
  if (dialogue) return <Dialogue key={key} dialogue={dialogue} />;
  return <Menu />;
}
