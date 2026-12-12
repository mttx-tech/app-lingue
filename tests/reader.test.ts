import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { exportBackup, parseBackup, restoreBackup } from '../src/db/backup.ts';
import { db } from '../src/db/db.ts';
import { getSummary } from '../src/db/progress.ts';
import { removeItem, saveItem, savedId } from '../src/db/saved.ts';
import { activeWord, expressionsAt, findGloss, toBlocks, tokenize, toSsml, wordsOf } from '../src/engine/reader.ts';

describe('parole di una frase', () => {
  it('tiene insieme contrazioni e numeri, e ricostruisce la frase', () => {
    const sentence = '"There\'s a bus at 7:30," he said.';
    expect(wordsOf(sentence)).toEqual(["There's", 'a', 'bus', 'at', '7:30', 'he', 'said']);
    expect(tokenize(sentence).map((t) => t.text).join('')).toBe(sentence);
  });
  it('mette un marcatore prima di ogni parola e protegge i caratteri speciali', () => {
    expect(toSsml('Tom & "I"')).toBe('<speak><mark name="0"/>Tom &amp; &quot;<mark name="1"/>I&quot;</speak>');
  });
  it('trova la parola che si sta ascoltando', () => {
    expect([0, 0.2, 0.9, 5].map((t) => activeWord([0.1, 0.5, 0.9], t))).toEqual([-1, 0, 2, 2]);
    expect(activeWord([], 3)).toBe(-1);
  });
});

describe('traduzioni preparate', () => {
  const glossary = [{ en: 'ran out of', it: 'corse fuori da' }, { en: 'out', it: 'fuori' }];
  it('riconosce l’espressione che contiene la parola toccata', () => {
    expect(expressionsAt(glossary, 'She ran out of the house.', 2).map((g) => g.it)).toEqual(['corse fuori da']);
    expect(expressionsAt(glossary, 'She ran out of the house.', 4)).toEqual([]);
  });
  it('ignora maiuscole e punteggiatura', () => expect(findGloss(glossary, 'Out!')?.it).toBe('fuori'));
  it('divide in paragrafi e battute', () => {
    expect(toBlocks([{ speaker: 'A' }, { speaker: 'A' }, { speaker: 'B' }, { speaker: 'B', p: true }]).map((b) => b.items.length)).toEqual([2, 1, 1]);
  });
});

describe('Da Imparare', () => {
  beforeEach(async () => {
    await Promise.all(db.tables.map((t) => t.clear()));
  });

  it('salva una volta sola, entra nel ripasso e si toglie del tutto', async () => {
    await saveItem({ en: 'in a hurry', it: 'in fretta', kind: 'phrase' });
    await saveItem({ en: 'In a hurry!', it: 'di corsa', kind: 'phrase' });
    expect(await db.saved.count()).toBe(1);
    expect(await getSummary()).toMatchObject({ saved: 1, due: 1 });
    await removeItem(savedId('in a hurry'));
    expect(await getSummary()).toMatchObject({ saved: 0, due: 0 });
  });

  it('è compreso nel backup', async () => {
    await saveItem({ en: 'trail', it: 'sentiero', kind: 'word' });
    const json = JSON.stringify(await exportBackup());
    await Promise.all(db.tables.map((t) => t.clear()));
    await restoreBackup(parseBackup(json));
    expect((await db.saved.get('saved.trail'))?.it).toBe('sentiero');
    expect(await db.cards.get('saved.trail')).toBeDefined();
  });

  it('accetta un backup fatto prima di questa funzione', async () => {
    const old = JSON.parse(JSON.stringify(await exportBackup()));
    delete old.data.saved;
    expect(parseBackup(JSON.stringify(old)).data.saved).toEqual([]);
  });
});
