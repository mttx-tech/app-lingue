// Lettore di testi e dialoghi: voce con velocità regolabile, parola evidenziata e traduzione al tocco.
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { db } from '../db/db.ts';
import { markActivity } from '../db/games.ts';
import { audioKey, readingVoice } from '../engine/audio.ts';
import { audioUrl, availableKeys, wordTimings } from '../engine/audioFiles.ts';
import { authorOfText, course, readings, wordByText } from '../engine/content.ts';
import { activeWord, expressionsAt, findGloss, normalize, toBlocks, tokenize, wordsOf } from '../engine/reader.ts';
import { levels, type Level, type Reading as Text } from '../schema/content.ts';
import { Dropdown, Page, Row } from '../ui/components.tsx';
import { Translation, type Entry } from '../ui/Translation.tsx';

const voiceOf = (text: Text, index: number) =>
  readingVoice(text, text.sentences[index]!.speaker, course.tts.voice, course.tts.altVoice);

/** Che cosa mostrare toccando una parola: prima le espressioni che la contengono, poi la parola. */
function wordEntries(text: Text, s: number, w: number): Entry[] {
  const sentence = text.sentences[s]!;
  const context = { en: sentence.en, it: sentence.it };
  const word = wordsOf(sentence.en)[w]!;
  const gloss = findGloss(text.glossary, word);
  const vocab = gloss ? undefined : wordByText(word);
  return [
    ...expressionsAt(text.glossary, sentence.en, w).map((g): Entry => ({ en: g.en, it: g.it, kind: 'phrase', note: 'Espressione', context })),
    { en: word, it: gloss?.it ?? vocab?.it, kind: 'word', ...(vocab && { note: 'Dal Vocabolario' }), context },
  ];
}

/** Traduzione di una selezione libera: quella preparata se c'è, altrimenti online. */
function selectionEntry(text: Text, selection: string): Entry {
  const wanted = normalize(selection);
  const sentence = text.sentences.find((s) => ` ${normalize(s.en)} `.includes(` ${wanted} `));
  const context = sentence && { en: sentence.en, it: sentence.it };
  const whole = sentence && normalize(sentence.en) === wanted;
  const kind = wanted.includes(' ') ? 'phrase' : 'word';
  if (whole) return { en: sentence.en, it: sentence.it, kind: 'phrase', context };
  const gloss = findGloss(text.glossary, selection) ?? wordByText(selection);
  return { en: gloss ? gloss.en : selection, it: gloss?.it, kind, context };
}

interface Clip { url: string; starts: number[] }

/** Riproduzione frase dopo frase, con la parola corrente. */
function usePlayer(text: Text, rate: number) {
  const [clips, setClips] = useState<Clip[] | null>();
  const [current, setCurrent] = useState<number>();
  const [playing, setPlaying] = useState(false);
  const [word, setWord] = useState(-1);
  const player = useRef<HTMLAudioElement | undefined>(undefined);
  const speed = useRef(rate);

  useEffect(() => {
    let active = true;
    void (async () => {
      const [keys, timings, found] = await Promise.all([
        availableKeys(),
        wordTimings(),
        Promise.all(text.sentences.map((s, i) => audioKey(voiceOf(text, i), s.en))),
      ]);
      if (active) setClips(found.every((k) => keys.has(k)) ? found.map((k) => ({ url: audioUrl(k), starts: timings[k] ?? [] })) : null);
    })();
    return () => {
      active = false;
      player.current?.pause();
    };
  }, [text]);

  useEffect(() => {
    speed.current = rate;
    if (player.current) player.current.playbackRate = rate;
  }, [rate]);

  // Mentre suona, la parola si aggiorna a ogni fotogramma.
  useEffect(() => {
    if (!playing || current === undefined) return;
    const starts = clips?.[current]?.starts ?? [];
    let frame = 0;
    const tick = () => {
      setWord(activeWord(starts, player.current?.currentTime ?? 0));
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [playing, current, clips]);

  function stop() {
    player.current?.pause();
    player.current = undefined;
    setPlaying(false);
    setCurrent(undefined);
    setWord(-1);
  }

  function playFrom(index: number) {
    const clip = clips?.[index];
    if (!clip) return stop();
    player.current?.pause();
    const audio = new Audio(clip.url);
    audio.defaultPlaybackRate = speed.current;
    audio.playbackRate = speed.current;
    audio.preservesPitch = true;
    player.current = audio;
    setCurrent(index);
    setWord(-1);
    setPlaying(true);
    audio.onended = () => {
      if (player.current !== audio) return;
      if (index + 1 < text.sentences.length) return playFrom(index + 1);
      stop();
      void markActivity(); // testo ascoltato fino in fondo: conta per la serie di giorni
    };
    audio.play().catch(() => player.current === audio && stop());
  }

  function pause() {
    player.current?.pause();
    setPlaying(false);
  }

  function toggle() {
    if (playing) return pause();
    if (!player.current) return playFrom(0);
    setPlaying(true);
    player.current.play().catch(stop);
  }

  return { clips, current, playing, word: playing || current !== undefined ? word : -1, playFrom, pause, toggle, stop };
}

type Picked = { type: 'word'; s: number; w: number } | { type: 'selection'; text: string };

/** Il testo selezionato a mano dentro il riquadro del testo. */
function useSelection(root: React.RefObject<HTMLElement | null>) {
  const [selected, setSelected] = useState('');
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onChange = () => {
      const selection = document.getSelection();
      const inside = selection?.anchorNode && root.current?.contains(selection.anchorNode);
      const value = inside ? selection.toString().replace(/\s+/g, ' ').trim() : '';
      clearTimeout(timer);
      // Toccando il pulsante la selezione può sparire un attimo prima del clic: si aspetta.
      if (wordsOf(value).length) setSelected(value);
      else timer = setTimeout(() => setSelected(''), 400);
    };
    document.addEventListener('selectionchange', onChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('selectionchange', onChange);
    };
  }, [root]);
  return [selected, () => { setSelected(''); document.getSelection()?.removeAllRanges(); }] as const;
}

function Reader({ text }: { text: Text }) {
  const savedRate = useLiveQuery(async () => Number((await db.settings.get('readerRate'))?.value ?? 1));
  const [chosenRate, setRate] = useState<number>();
  const rate = chosenRate ?? savedRate ?? 1;
  const player = usePlayer(text, rate);
  const [picked, setPicked] = useState<Picked>();
  const [translated, setTranslated] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const [selection, clearSelection] = useSelection(body);

  useEffect(() => {
    if (player.current !== undefined) body.current?.querySelector('.sentence.playing')?.scrollIntoView({ block: 'nearest' });
  }, [player.current]);

  // La parola toccata non deve restare nascosta sotto il riquadro della traduzione.
  useEffect(() => {
    const word = body.current?.querySelector('.word.open')?.getBoundingClientRect();
    const sheet = document.querySelector('.sheet')?.getBoundingClientRect();
    if (word && sheet && word.bottom > sheet.top - 8) window.scrollBy(0, word.bottom - sheet.top + 24);
  }, [picked]);

  const changeRate = (value: number) => {
    setRate(value);
    void db.settings.put({ key: 'readerRate', value });
  };

  const pick = (next: Picked) => {
    player.pause();
    setPicked(next);
  };

  const tapWord = (s: number, w: number) => {
    // Dopo una selezione trascinata il clic non deve aprire la singola parola.
    if (document.getSelection()?.toString().trim()) return;
    pick({ type: 'word', s, w });
  };

  const sentencePart = (s: number): ReactNode => (
    <span key={s} className={`sentence${player.current === s ? ' playing' : ''}`}>
      {tokenize(text.sentences[s]!.en).map((token, i) => {
        const w = token.word;
        if (w === undefined) return token.text;
        const spoken = player.current === s && player.word === w;
        const open = picked?.type === 'word' && picked.s === s && picked.w === w;
        return (
          <span
            key={i}
            role="button"
            tabIndex={0}
            className={`word${spoken ? ' spoken' : ''}${open ? ' open' : ''}`}
            onClick={() => tapWord(s, w)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                pick({ type: 'word', s, w });
              }
            }}
          >
            {token.text}
          </span>
        );
      })}
    </span>
  );

  const author = authorOfText(text.id);
  // Nella poesia ogni frase è un verso e va su una riga.
  const join = (parts: ReactNode[]) => parts.map((part, i) => [i > 0 && (text.verse ? <br key={`br${i}`} /> : ' '), part]);

  const sentenceIndex = picked?.type === 'word' ? picked.s : undefined;
  const sentence = sentenceIndex === undefined ? undefined : text.sentences[sentenceIndex]!;
  const voice = sentenceIndex === undefined ? undefined : voiceOf(text, sentenceIndex);
  const entries = !picked ? [] : picked.type === 'word' ? wordEntries(text, picked.s, picked.w) : [selectionEntry(text, picked.text)];

  return (
    <Page title={text.title} back={author ? `#/authors/${author.id}` : '#/reading'}>
      <p className="muted">{text.titleIt} · {text.level}</p>
      {text.source && (
        <p className="muted">Testo originale: {author?.name}, <cite>{text.source.work}</cite> ({text.source.year}), {text.source.where}.</p>
      )}
      <p className="muted">Tocca una parola per tradurla, oppure seleziona più parole.</p>
      <button className="button secondary" aria-pressed={translated} onClick={() => setTranslated(!translated)}>
        {translated ? 'Nascondi la traduzione' : 'Mostra la traduzione'}
      </button>
      {player.clips === null && <p className="card">Audio non ancora generato per questo testo.</p>}
      <div ref={body} className="reader">
        {toBlocks(text.sentences).map((block) => (
          <div className="block" key={block.items[0]!.index}>
            {block.speaker && <strong>{text.speakers?.[block.speaker as 'A' | 'B']}</strong>}
            <p lang="en">{join(block.items.map(({ index }) => sentencePart(index)))}</p>
            {translated && <p className="muted">{join(block.items.map(({ sentence: s }) => s.it))}</p>}
          </div>
        ))}
      </div>

      <div className="dock">
        {picked && (
          <div className="sheet" role="dialog" aria-label="Traduzione">
            <button type="button" className="close" aria-label="Chiudi la traduzione" onClick={() => setPicked(undefined)}>×</button>
            {entries.map((entry) => <Translation key={entry.en} entry={entry} source={text.id} />)}
            {sentence && sentenceIndex !== undefined && (
              <details>
                <summary>Frase intera</summary>
                <Translation
                  key={sentence.en}
                  entry={{ en: sentence.en, it: sentence.it, kind: 'phrase', context: sentence, voice }}
                  source={text.id}
                />
              </details>
            )}
            {player.clips && sentenceIndex !== undefined && (
              <button type="button" className="audio-button" onClick={() => { setPicked(undefined); player.playFrom(sentenceIndex); }}>
                ▶ Leggi da qui
              </button>
            )}
          </div>
        )}
        {selection && (
          <button
            type="button"
            className="button"
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => { pick({ type: 'selection', text: selection }); clearSelection(); }}
          >
            Traduci la selezione
          </button>
        )}
        {player.clips && !picked && (
          <div className="player">
            <button type="button" className="audio-button" onClick={player.toggle}>
              {player.playing ? '❚❚ Pausa' : '▶ Ascolta'}
            </button>
            {player.current !== undefined && (
              <button type="button" className="audio-button" aria-label="Ferma e torna all’inizio" onClick={player.stop}>■</button>
            )}
            <label>
              <span>Velocità <output>{rate.toFixed(2)}×</output></span>
              <input type="range" min="0.5" max="1.5" step="0.05" value={rate} onChange={(e) => changeRate(Number(e.target.value))} />
            </label>
          </div>
        )}
      </div>
    </Page>
  );
}

/** Tendine aperte o chiuse a mano: restano così tornando da un testo, fino alla chiusura dell'app. */
const toggled = new Map<Level, boolean>();

function List({ studying }: { studying?: Level }) {
  // Solo gli argomenti del corso: i testi degli autori stanno nella sezione Autori.
  const listed = course.topics.flatMap((topic) => readings.filter((r) => r.topic === topic.id));
  const available = levels.filter((level) => listed.some((r) => r.level === level));
  // Se il livello in studio non ha testi (C1), si apre il più alto disponibile.
  const open = available.filter((level) => studying && levels.indexOf(level) <= levels.indexOf(studying)).at(-1) ?? available[0];
  return (
    <Page title="Letture" back="#/read">
      <p className="muted">Leggi e ascolta. Tocca le parole che non conosci e salvale in «Da Imparare».</p>
      <Row href="#/saved" title="Da Imparare" detail="→" />
      {available.map((level) => {
        const items = listed.filter((r) => r.level === level);
        return (
          <Dropdown key={level} id={level} title={level} detail={`${items.length} testi`} open={level === open} toggled={toggled}>
            {course.topics.map((topic) => {
              const own = items.filter((r) => r.topic === topic.id);
              if (own.length === 0) return null;
              return (
                <section key={topic.id}>
                  <h3>{topic.title}</h3>
                  {own.map((r) => (
                    <Row key={r.id} href={`#/reading/${r.id}`} title={r.title} detail={r.speakers ? 'dialogo' : 'testo'} />
                  ))}
                </section>
              );
            })}
          </Dropdown>
        );
      })}
    </Page>
  );
}

export function Reading({ textId, studying }: { textId?: string; studying?: Level }) {
  const text = readings.find((r) => r.id === textId);
  return text ? <Reader key={text.id} text={text} /> : <List studying={studying} />;
}
