// «Da Imparare»: le parole e le frasi salvate dal lettore.
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db.ts';
import { removeItem } from '../db/saved.ts';
import { AudioButton } from '../ui/AudioButton.tsx';
import { Page } from '../ui/components.tsx';

export function SavedList() {
  const items = useLiveQuery(() => db.saved.orderBy('addedAt').reverse().toArray());
  if (!items) return null;
  return (
    <Page title="Da Imparare" back="#/read">
      {items.length === 0 ? (
        <>
          <p className="card">Ancora niente. Apri una lettura, tocca una parola o seleziona una frase e premi «＋ Da Imparare».</p>
          <a className="button" href="#/reading">Vai alle letture</a>
        </>
      ) : (
        <>
          <p className="muted">{items.length === 1 ? '1 voce' : `${items.length} voci`} · entrano nel Ripasso del giorno.</p>
          <a className="button" href="#/game/review">Ripassa</a>
          {items.map((item) => (
            <div className="card" key={item.id}>
              <div lang="en"><strong>{item.en}</strong></div>
              <div>{item.it}</div>
              {item.context && <div className="muted" lang="en">{item.context}</div>}
              <AudioButton text={item.en} voice={item.voice} />
              <button type="button" className="audio-button save" aria-label={`Togli: ${item.en}`} onClick={() => void removeItem(item.id)}>
                Togli
              </button>
            </div>
          ))}
        </>
      )}
    </Page>
  );
}
