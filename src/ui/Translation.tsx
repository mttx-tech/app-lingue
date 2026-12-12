// Una traduzione nel lettore: preparata da noi oppure chiesta online, salvabile in «Da Imparare».
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useState } from 'react';
import { db } from '../db/db.ts';
import { saveItem, savedId } from '../db/saved.ts';
import { translateOnline, type Online } from '../engine/translate.ts';
import { AudioButton } from './AudioButton.tsx';

export interface Entry {
  en: string;
  /** Assente: si chiede online. */
  it?: string;
  kind: 'word' | 'phrase';
  /** Da dove viene la traduzione preparata. */
  note?: string;
  /** Frase in cui compare. */
  context?: { en: string; it: string };
  voice?: string;
}

export function Translation({ entry, source }: { entry: Entry; source: string }) {
  const [online, setOnline] = useState<Online>();
  const saved = useLiveQuery(async () => !!(await db.saved.get(savedId(entry.en))), [entry.en]);

  useEffect(() => {
    if (entry.it !== undefined) return;
    let active = true;
    setOnline(undefined);
    void translateOnline(entry.en).then((result) => active && setOnline(result));
    return () => {
      active = false;
    };
  }, [entry.en, entry.it]);

  const it = entry.it ?? (online && 'it' in online ? online.it : undefined);
  const isSentence = entry.context?.en === entry.en;

  return (
    <div className="translation">
      <div lang="en"><strong>{entry.en}</strong></div>
      {it !== undefined && <div>{it}</div>}
      {entry.note && <div className="muted">{entry.note}</div>}
      {entry.it === undefined && !online && <div className="muted" role="status">Traduco…</div>}
      {online && 'error' in online && <div className="wrong" role="status">{online.error}</div>}
      {entry.it === undefined && it !== undefined && <div className="muted">Traduzione automatica (MyMemory)</div>}
      <div className="actions">
        <AudioButton text={entry.en} voice={entry.voice} />
        {it !== undefined && (
          <button
            type="button"
            className="audio-button"
            disabled={saved !== false}
            onClick={() => void saveItem({
              en: entry.en,
              it,
              kind: entry.kind,
              source,
              ...(entry.context && !isSentence && { context: entry.context.en, contextIt: entry.context.it }),
              ...(entry.voice && { voice: entry.voice }),
            })}
          >
            {saved ? '✓ In Da Imparare' : '＋ Da Imparare'}
          </button>
        )}
      </div>
    </div>
  );
}
