import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { audioKey, collectTexts, normalizeText } from '../src/engine/audio.ts';

describe('chiave audio', () => {
  it('è lo SHA-1 di voce, a capo e testo (stesso calcolo dello script e dell’app)', async () => {
    const expected = createHash('sha1').update('en-US-Neural2-F\nHello there').digest('hex');
    expect(await audioKey('en-US-Neural2-F', 'Hello there')).toBe(expected);
  });
  it('cambia con la voce e con il testo', async () => {
    const a = await audioKey('voce-a', 'Hello');
    expect(await audioKey('voce-b', 'Hello')).not.toBe(a);
    expect(await audioKey('voce-a', 'Hello!')).not.toBe(a);
  });
  it('ignora gli spazi in più', async () => {
    expect(normalizeText('  Hello   there \n')).toBe('Hello there');
    expect(await audioKey('v', ' Hello   there')).toBe(await audioKey('v', 'Hello there'));
  });
});

describe('testi da sintetizzare', () => {
  it('raccoglie parole ed esempi senza doppioni, in ordine', () => {
    const texts = collectTexts(
      [{ examples: [{ en: 'I am here.' }] }],
      [{ en: 'check', examples: [{ en: 'I am here.' }, { en: 'Check it.' }] }],
    );
    expect(texts).toEqual(['Check it.', 'I am here.', 'check']);
  });
});
