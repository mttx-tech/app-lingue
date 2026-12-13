// Controlla schemi, id unici, ordine delle lezioni e coerenza degli esercizi.
// Il controllo degli mp3 arriva allo step 8.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { allClips } from '../src/engine/audio.ts';
import { findGloss, normalize, wordsOf } from '../src/engine/reader.ts';
import type { Author, ListeningFile, Reading } from '../src/schema/content.ts';
import { AUTHORS_TOPIC, authorsSchema, courseSchema, lessonSchema, levels, listeningFileSchema, placementSchema, readingSchema, vocabFileSchema } from '../src/schema/content.ts';

const errors: string[] = [];
const ids = new Set<string>();
const addId = (id: string, file: string) => {
  if (ids.has(id)) errors.push(`${file}: id duplicato ${id}`);
  ids.add(id);
};

const files = (readdirSync('content', { recursive: true }) as string[]).filter((f) => f.endsWith('.json') && !f.endsWith('audio-manifest.json') && !f.endsWith('reading-timings.json'));
// course.json per primo: serve a controllare i riferimenti.
files.sort((a, b) => Number(b.endsWith('course.json')) - Number(a.endsWith('course.json')));

const courses = new Map<string, { topics: Set<string>; grammar: string[]; tts: { voice: string; altVoice: string } }>();
const allListening = new Map<string, ListeningFile[]>();
const allReading = new Map<string, Reading[]>();
const allAuthors = new Map<string, Author[]>();
const allLessons = new Map<string, { examples: { en: string }[] }[]>();
const allWords = new Map<string, { en: string; examples: { en: string }[] }[]>();
const push = <T>(map: Map<string, T[]>, lang: string, items: T[]) => map.set(lang, [...(map.get(lang) ?? []), ...items]);
const lessonIds = new Map<string, string[]>();
const bag = (s: string) => s.toLowerCase().replace(/[.,!?]/g, '').split(/\s+/).sort().join(' ');

for (const relative of files) {
  const file = join('content', relative);
  const parts = relative.split(sep);
  const [lang = '', kind = ''] = parts;
  const fail = (message: string) => errors.push(`${file}: ${message}`);
  try {
    const data: unknown = JSON.parse(readFileSync(file, 'utf8'));
    if (kind === 'course.json') {
      const course = courseSchema.parse(data);
      courses.set(lang, { topics: new Set(course.topics.map((t) => t.id)), grammar: course.grammar, tts: course.tts });
    } else if (kind === 'placement.json') {
      const placement = placementSchema.parse(data);
      for (const q of placement.questions) {
        addId(q.id, file);
        if (!q.options.includes(q.answer)) fail(`${q.id}: la risposta non è tra le opzioni`);
      }
      // Il test di piazzamento arriva al C1.
      for (const level of levels.filter((l) => l !== 'C2')) {
        if (placement.questions.filter((q) => q.level === level).length < 2) fail(`servono almeno 2 domande di livello ${level}`);
      }
    } else if (kind === 'grammar') {
      const lesson = lessonSchema.parse(data);
      addId(lesson.id, file);
      push(allLessons, lang, [lesson]);
      lessonIds.set(lang, [...(lessonIds.get(lang) ?? []), lesson.id]);
      if ((lesson.rule.split('*').length - 1) % 2) fail('asterischi non appaiati nella regola');
      const level = lesson.level.toLowerCase();
      if (parts[2] !== level) fail(`lezione di livello ${lesson.level} nella cartella ${parts[2]}`);
      if (!lesson.id.startsWith(`${lang}.${level}.`)) fail(`l'id ${lesson.id} non corrisponde al livello`);
      for (const e of lesson.exercises) {
        addId(e.id, file);
        if (!e.id.startsWith(`${lesson.id}.`)) fail(`${e.id}: id fuori dalla lezione`);
        if (e.type === 'choice') {
          if (!e.options.includes(e.answer)) fail(`${e.id}: la risposta non è tra le opzioni`);
          if (new Set(e.options).size !== e.options.length) fail(`${e.id}: opzioni ripetute`);
        }
        if (e.type === 'fill' && !e.prompt.includes('___')) fail(`${e.id}: manca lo spazio ___`);
        if (e.type === 'order') {
          if (e.answers[0]!.includes(',')) fail(`${e.id}: niente virgole nelle frasi da riordinare`);
          if (e.answers.some((a) => bag(a) !== bag(e.answers[0]!))) fail(`${e.id}: le risposte usano parole diverse`);
        }
      }
    } else if (kind === 'vocab') {
      const vocab = vocabFileSchema.parse(data);
      if (!courses.get(lang)?.topics.has(vocab.topic)) fail(`argomento sconosciuto ${vocab.topic}`);
      push(allWords, lang, vocab.words);
      const seen = new Set<string>();
      for (const w of vocab.words) {
        addId(w.id, file);
        if (!w.id.startsWith(`${lang}.${vocab.topic}.`)) fail(`${w.id}: id fuori dall'argomento`);
        if (!(w.ipa.length > 2 && w.ipa.startsWith('/') && w.ipa.endsWith('/'))) fail(`${w.id}: IPA tra barre`);
        const key = `${w.en.toLowerCase()}|${w.pos}`;
        if (seen.has(key)) fail(`${w.id}: parola ripetuta`);
        seen.add(key);
      }
    } else if (kind === 'listening') {
      const data2 = listeningFileSchema.parse(data);
      push(allListening, lang, [data2]);
      const inOptions = (where: string, options: string[], answer: string) => {
        if (!options.includes(answer)) fail(`${where}: la risposta non è tra le opzioni`);
        if (new Set(options).size !== options.length) fail(`${where}: opzioni ripetute`);
      };
      if (data2.type === 'minimal-pair') {
        for (const u of data2.units) {
          addId(u.id, file);
          for (const [a, b] of u.pairs) if (a.en.toLowerCase() === b.en.toLowerCase()) fail(`${u.id}: coppia con due parole uguali`);
        }
      } else if (data2.type === 'pick-meaning') {
        for (const item of data2.items) {
          addId(item.id, file);
          inOptions(item.id, item.options, item.answer);
          if (item.mode === 'heard' && item.answer !== item.en) fail(`${item.id}: in modalità heard la risposta deve essere la frase sentita`);
        }
      } else if (data2.type === 'dialogue') {
        for (const d of data2.items) {
          addId(d.id, file);
          d.questions.forEach((q, i) => inOptions(`${d.id} domanda ${i + 1}`, q.options, q.answer));
          if (!d.lines.some((l) => l.speaker === 'A') || !d.lines.some((l) => l.speaker === 'B')) fail(`${d.id}: servono entrambi i personaggi`);
        }
      } else {
        for (const item of data2.items) addId(item.id, file);
      }
    } else if (kind === 'reading') {
      const reading = readingSchema.parse(data);
      addId(reading.id, file);
      push(allReading, lang, [reading]);
      if (reading.topic !== AUTHORS_TOPIC && !courses.get(lang)?.topics.has(reading.topic)) fail(`argomento sconosciuto ${reading.topic}`);
      if (reading.topic === AUTHORS_TOPIC && !reading.voice) fail('i testi degli Autori hanno la voce dell\'autore (voice)');
      if (reading.speakers ? !reading.male || reading.sentences.some((s) => !s.speaker) : reading.sentences.some((s) => s.speaker)) {
        fail('nei dialoghi servono speakers, male e chi parla in ogni frase; negli altri testi nessuno dei tre');
      }
      const all = ` ${reading.sentences.map((s) => normalize(s.en)).join(' | ')} `;
      const names = Object.values(reading.speakers ?? {}).map(normalize);
      const seen = new Set<string>();
      for (const g of reading.glossary) {
        const key = normalize(g.en);
        if (seen.has(key)) fail(`glossario: «${g.en}» ripetuto`);
        seen.add(key);
        if (!all.includes(` ${key} `) && !names.includes(key)) fail(`glossario: «${g.en}» non compare nel testo`);
      }
      const uncovered = [...new Set(reading.sentences.flatMap((s) => wordsOf(s.en)).map(normalize))].filter((w) => !findGloss(reading.glossary, w));
      if (uncovered.length) console.log(`${file}: parole senza traduzione preparata: ${uncovered.join(', ')}`);
    } else if (kind === 'authors') {
      const { authors } = authorsSchema.parse(data);
      for (const a of authors) {
        addId(a.id, file);
        if (a.born >= a.died) fail(`${a.id}: date di nascita e morte`);
        if (a.portrait && !existsSync(join('public', 'authors', a.portrait.file))) fail(`${a.id}: manca il ritratto public/authors/${a.portrait.file}`);
      }
      push(allAuthors, lang, authors);
    } else {
      fail('tipo di file non riconosciuto');
    }
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }
}

// Autori: ogni autore elenca testi esistenti con la sua voce; ogni testo della sezione ha un autore.
for (const [lang, authors] of allAuthors) {
  const texts = new Map((allReading.get(lang) ?? []).map((r) => [r.id, r]));
  const owned = new Set<string>();
  for (const a of authors) {
    for (const id of a.texts) {
      const t = texts.get(id);
      if (!t) errors.push(`${a.id}: il testo ${id} non esiste`);
      else if (t.topic !== AUTHORS_TOPIC || t.voice !== a.voice) errors.push(`${a.id}: il testo ${id} deve avere topic ${AUTHORS_TOPIC} e la voce ${a.voice}`);
      if (owned.has(id)) errors.push(`${a.id}: il testo ${id} è già di un altro autore`);
      owned.add(id);
    }
  }
  for (const t of texts.values()) if (t.topic === AUTHORS_TOPIC && !owned.has(t.id)) errors.push(`${t.id}: testo della sezione Autori senza autore`);
}

for (const [lang, course] of courses) {
  const found = lessonIds.get(lang) ?? [];
  for (const id of found) if (!course.grammar.includes(id)) errors.push(`content/${lang}/course.json: manca ${id} nell'elenco "grammar"`);
  for (const id of course.grammar) if (!found.includes(id)) errors.push(`content/${lang}/course.json: la lezione ${id} non esiste`);
}

// Audio: l'elenco dei file presenti deve corrispondere ai file su disco. I file mancanti non bloccano
// la build (si generano con scripts/generate-audio.ts); con --strict-audio sì.
for (const [lang, course] of courses) {
  const keys = await allClips(course.tts, allLessons.get(lang) ?? [], allWords.get(lang) ?? [], allListening.get(lang) ?? [], allReading.get(lang) ?? []);
  const manifestFile = `content/${lang}/audio-manifest.json`;
  const listed = new Set<string>(existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, 'utf8')) : []);
  for (const key of listed) {
    if (!keys.has(key)) errors.push(`${manifestFile}: ${key} non corrisponde a nessun testo (esegui generate-audio --manifest)`);
    else if (!existsSync(`public/audio/${lang}/${key}.mp3`)) errors.push(`${manifestFile}: manca il file ${key}.mp3`);
  }
  const missing = keys.size - [...keys.keys()].filter((k) => listed.has(k)).length;
  console.log(`Audio (${lang}): ${keys.size - missing} clip su ${keys.size}${missing ? `, ${missing} da generare` : ''}.`);
  if (missing && process.argv.includes('--strict-audio')) errors.push(`${lang}: ${missing} clip audio mancanti`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Contenuti validi: ${files.length} file, ${ids.size} id.`);
