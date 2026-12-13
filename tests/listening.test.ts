import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { listeningClips } from '../src/engine/audio.ts';
import { listeningFileSchema, type ListeningFile } from '../src/schema/content.ts';

const files: ListeningFile[] = readdirSync('content/en/listening').map((f) =>
  listeningFileSchema.parse(JSON.parse(readFileSync(`content/en/listening/${f}`, 'utf8'))));
const byType = <T extends ListeningFile['type']>(type: T) => files.find((f) => f.type === type) as Extract<ListeningFile, { type: T }>;

describe('contenuti di Ascolto', () => {
  it('ci sono tutti e cinque i tipi di attività', () => {
    expect(files.map((f) => f.type).sort()).toEqual(['dialogue', 'dictation', 'minimal-pair', 'pick-meaning', 'shadowing']);
  });
  it('ogni livello da A1 a C2 ha ascolta e scegli, dettati, dialoghi e shadowing', () => {
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
      expect(byType('pick-meaning').items.filter((i) => i.level === level).length, level).toBeGreaterThanOrEqual(10);
      expect(byType('dictation').items.filter((i) => i.level === level).length, level).toBeGreaterThanOrEqual(10);
      expect(byType('dialogue').items.filter((i) => i.level === level).length, level).toBeGreaterThanOrEqual(2);
      expect(byType('shadowing').items.filter((i) => i.level === level).length, level).toBeGreaterThanOrEqual(1);
    }
  });
  it("in «ascolta e scegli» ogni livello ha almeno 5 domande per modalità", () => {
    for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"])
      for (const mode of ["heard", "meaning"])
        expect(byType("pick-meaning").items.filter((i) => i.level === level && i.mode === mode).length, `${level} ${mode}`).toBeGreaterThanOrEqual(5);
  });
  it('le coppie minime hanno almeno 5 coppie per suono e IPA diverse', () => {
    for (const unit of byType('minimal-pair').units) {
      expect(unit.pairs.length, unit.id).toBeGreaterThanOrEqual(5);
      for (const [a, b] of unit.pairs) expect(a.ipa, `${unit.id} ${a.en}`).not.toBe(b.ipa);
    }
  });
});

describe('voci della sezione Ascolto', () => {
  it('solo il personaggio maschile di un dialogo usa la seconda voce', () => {
    const clips = listeningClips(files, 'principale', 'seconda');
    const dialogues = byType('dialogue').items;
    const expected = dialogues.flatMap((d) => d.lines.filter((l) => l.speaker === d.male)).length;
    expect(clips.filter((c) => c.voice === 'seconda')).toHaveLength(expected);
    expect(expected).toBe(dialogues.length * 4);
  });
});
