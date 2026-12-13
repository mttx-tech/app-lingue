// Genera gli mp3 mancanti con Google Cloud Text-to-Speech.
//
//   node scripts/generate-audio.ts                 prova a vuoto: conta clip e caratteri, non chiama Google
//   node scripts/generate-audio.ts --run --limit=5 genera solo 5 clip (per sentire la voce)
//   node scripts/generate-audio.ts --run           genera tutte le clip mancanti
//   ... --voice=en-US-Neural2-D                    solo le clip di quella voce (es. per un assaggio)
//   ... --topic=authors                             solo le clip dei testi di quell’argomento del lettore
//   node scripts/generate-audio.ts --list-voices   elenca le voci disponibili per la lingua
//   node scripts/generate-audio.ts --manifest      riallinea l'elenco dei file presenti (senza chiamate)
//   node scripts/generate-audio.ts --prune         cancella gli mp3 che non servono più
//
// La chiave di accesso NON sta nel progetto: si passa con la variabile d'ambiente
// GOOGLE_TTS_API_KEY, oppure GOOGLE_TTS_API_KEY_FILE con il percorso di un file che la contiene.
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { allClips, audioKey, readingClips, type Clip } from '../src/engine/audio.ts';
import { toSsml, wordsOf } from '../src/engine/reader.ts';
import type { ListeningFile, Reading } from '../src/schema/content.ts';

const LANG = 'en';
const AUDIO_DIR = `public/audio/${LANG}`;
const MANIFEST = `content/${LANG}/audio-manifest.json`;
const USAGE_FILE = 'scripts/.tts-usage.json';
// Istanti (in secondi) in cui inizia ogni parola delle frasi del lettore.
const TIMINGS = `content/${LANG}/reading-timings.json`;
// Soglia mensile prudente: sotto la più bassa delle soglie gratuite viste (1 milione di caratteri).
const MONTHLY_LIMIT = Number(process.env.TTS_MONTHLY_LIMIT ?? 900_000);
const ENDPOINT = 'https://texttospeech.googleapis.com/v1';
// Gli istanti delle parole si ottengono solo dalla versione «beta» dell'API.
const BETA_ENDPOINT = 'https://texttospeech.googleapis.com/v1beta1';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const limit = Number(args.find((a) => a.startsWith('--limit='))?.split('=')[1] ?? Infinity);

const course = JSON.parse(readFileSync(`content/${LANG}/course.json`, 'utf8')) as { tts: { languageCode: string; voice: string; altVoice: string } };
const { languageCode, voice, altVoice } = course.tts;
const onlyVoice = args.find((a) => a.startsWith('--voice='))?.split('=')[1];

// --- contenuti -------------------------------------------------------------------------
const jsonFiles = (dir: string): string[] =>
  (readdirSync(dir, { recursive: true }) as string[]).filter((f) => f.endsWith('.json')).map((f) => join(dir, f));
const read = <T>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;

const lessons = jsonFiles(`content/${LANG}/grammar`).map((f) => read<{ examples: { en: string }[] }>(f));
const words = jsonFiles(`content/${LANG}/vocab`).flatMap((f) => read<{ words: { en: string; examples: { en: string }[] }[] }>(f).words);
const listening = jsonFiles(`content/${LANG}/listening`).map((f) => read<ListeningFile>(f));
const reading = existsSync(`content/${LANG}/reading`) ? jsonFiles(`content/${LANG}/reading`).map((f) => read<Reading>(f)) : [];
const wanted: Map<string, Clip> = await allClips(course.tts, lessons, words, listening, reading);
const timings: Record<string, number[]> = existsSync(TIMINGS) ? read(TIMINGS) : {};
const saveTimings = () => {
  const keys = Object.keys(timings).filter((k) => wanted.get(k)?.timed).sort();
  writeFileSync(TIMINGS, JSON.stringify(Object.fromEntries(keys.map((k) => [k, timings[k]]))) + '\n');
};

const onDisk = (): Set<string> =>
  new Set(existsSync(AUDIO_DIR) ? readdirSync(AUDIO_DIR).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)) : []);

function writeManifest() {
  const present = [...wanted.keys()].filter((k) => onDisk().has(k)).sort();
  writeFileSync(MANIFEST, JSON.stringify(present) + '\n');
  return present.length;
}

// --- consumo mensile -------------------------------------------------------------------
const month = new Date().toISOString().slice(0, 7);
const usage: Record<string, number> = existsSync(USAGE_FILE) ? read(USAGE_FILE) : {};
const used = () => usage[month] ?? 0;
const saveUsage = () => writeFileSync(USAGE_FILE, JSON.stringify(usage, null, 2) + '\n');

// --- chiave ----------------------------------------------------------------------------
function apiKey(): string {
  const file = process.env.GOOGLE_TTS_API_KEY_FILE;
  const key = (file ? readFileSync(file, 'utf8') : process.env.GOOGLE_TTS_API_KEY ?? '').trim();
  if (!key) {
    console.error('Manca la chiave: imposta GOOGLE_TTS_API_KEY (o GOOGLE_TTS_API_KEY_FILE con il percorso di un file che la contiene).');
    process.exit(1);
  }
  return key;
}

async function google(path: string, key: string, body?: unknown, endpoint = ENDPOINT): Promise<{ status: number; json: any }> {
  const res = await fetch(`${endpoint}/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'X-Goog-Api-Key': key, 'Content-Type': 'application/json' } : { 'X-Goog-Api-Key': key },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, json: await res.json().catch(() => ({})) };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// --- comandi ---------------------------------------------------------------------------
if (flag('list-voices')) {
  // --lang=en-GB per le voci di un'altra varietà (es. gli autori britannici della sezione Autori).
  const lang = args.find((a) => a.startsWith('--lang='))?.split('=')[1] ?? languageCode;
  const { status, json } = await google(`voices?languageCode=${lang}`, apiKey());
  if (status !== 200) fail(status, json);
  for (const v of json.voices ?? []) console.log(`${v.name}\t${v.ssmlGender}`);
  process.exit(0);
}

if (flag('manifest')) {
  console.log(`Elenco aggiornato: ${writeManifest()} clip presenti su ${wanted.size}.`);
  process.exit(0);
}

// Con --topic si contano e si generano solo le clip dei testi di quell’argomento; elenco e tempi restano completi.
const onlyTopic = args.find((a) => a.startsWith('--topic='))?.split('=')[1];
const topicKeys = onlyTopic
  ? new Set(await Promise.all(readingClips(reading.filter((r) => r.topic === onlyTopic), voice, altVoice).map((c) => audioKey(c.voice, c.text))))
  : undefined;
if (topicKeys && topicKeys.size === 0) {
  console.error(`Nessun testo con argomento «${onlyTopic}».`);
  process.exit(1);
}

const present = onDisk();
// Una frase del lettore è da (ri)generare anche se c'è l'mp3 ma mancano i tempi.
const missing = [...wanted].filter(([k, c]) => (!topicKeys || topicKeys.has(k)) && (!present.has(k) || (c.timed && !timings[k])));
const orphans = [...present].filter((k) => !wanted.has(k));
const missingChars = missing.reduce((n, [, c]) => n + c.text.length, 0);

if (flag('prune')) {
  for (const k of orphans) unlinkSync(join(AUDIO_DIR, `${k}.mp3`));
  saveTimings();
  console.log(`Cancellati ${orphans.length} mp3 inutilizzati.`);
  console.log(`Elenco aggiornato: ${writeManifest()} clip presenti.`);
  process.exit(0);
}

console.log(`Voci: ${voice} e ${altVoice} (${languageCode})`);
const scope = topicKeys?.size ?? wanted.size;
if (onlyTopic) console.log(`Solo l’argomento «${onlyTopic}».`);
console.log(`Clip necessarie: ${scope}, già presenti: ${scope - missing.length}, da generare: ${missing.length}`);
console.log(`Caratteri da sintetizzare: ${missingChars}; usati questo mese (${month}): ${used()}; soglia di sicurezza: ${MONTHLY_LIMIT}`);
if (orphans.length) console.log(`mp3 non più utilizzati: ${orphans.length} (si cancellano con --prune)`);

if (!flag('run')) {
  console.log('\nProva a vuoto: nessuna chiamata a Google. Per generare aggiungi --run (con --limit=5 per un assaggio).');
  process.exit(0);
}

const todo = missing.filter(([, c]) => !onlyVoice || c.voice === onlyVoice).slice(0, limit);
const todoChars = todo.reduce((n, [, c]) => n + c.text.length, 0);
if (used() + todoChars > MONTHLY_LIMIT) {
  console.error(`Fermo: ${used()} + ${todoChars} caratteri superano la soglia mensile di ${MONTHLY_LIMIT}. Usa --limit=N o aumenta TTS_MONTHLY_LIMIT dopo aver controllato la soglia gratuita sulla console Google.`);
  process.exit(1);
}
if (todo.length === 0) {
  console.log(`Niente da generare. Elenco aggiornato: ${writeManifest()} clip.`);
  process.exit(0);
}

const key = apiKey();
mkdirSync(AUDIO_DIR, { recursive: true });

function fail(status: number, json: any): never {
  const message = json?.error?.message ?? 'errore sconosciuto';
  console.error(`Google ha risposto ${status}: ${message}`);
  if (status === 400 || status === 403 || status === 401) {
    console.error('Controlla: API Text-to-Speech attivata, fatturazione attiva sul progetto, chiave valida e non limitata ad altre API, nome della voce corretto (vedi --list-voices).');
  }
  process.exit(1);
}

async function generate(k: string, { text, voice: name, timed }: Clip): Promise<Buffer> {
  for (let attempt = 1; ; attempt++) {
    const { status, json } = await google('text:synthesize', key, {
      input: timed ? { ssml: toSsml(text) } : { text },
      // Il codice lingua viene dal nome della voce (en-GB-Neural2-B → en-GB): gli autori britannici hanno voci en-GB.
      voice: { languageCode: name.split('-').slice(0, 2).join('-'), name },
      audioConfig: { audioEncoding: 'MP3', sampleRateHertz: 24000 },
      ...(timed && { enableTimePointing: ['SSML_MARK'] }),
    }, timed ? BETA_ENDPOINT : ENDPOINT);
    if (status === 200) {
      if (timed) {
        const marks = new Map<string, number>((json.timepoints ?? []).map((p: any) => [p.markName, p.timeSeconds ?? 0]));
        const starts = wordsOf(text).map((_, i) => marks.get(String(i)));
        // Elenco vuoto = la voce non ha dato tutti i tempi: niente evidenziazione parola per parola.
        timings[k] = starts.every((t) => t !== undefined) ? starts.map((t) => Math.round(t! * 1000) / 1000) : [];
        console.log(`  tempi: ${marks.size} su ${starts.length} parole  ${text}`);
      }
      return Buffer.from(json.audioContent as string, 'base64');
    }
    if ((status === 429 || status >= 500) && attempt < 5) {
      await sleep(1000 * 2 ** attempt);
      continue;
    }
    fail(status, json);
  }
}

let done = 0;
let bytes = 0;
const queue = [...todo];
async function worker() {
  for (let item = queue.shift(); item; item = queue.shift()) {
    const [k, clip] = item;
    const audio = await generate(k, clip);
    writeFileSync(join(AUDIO_DIR, `${k}.mp3`), audio);
    usage[month] = used() + clip.text.length;
    bytes += audio.length;
    if (++done % 25 === 0) {
      saveUsage();
      saveTimings();
      console.log(`${done} / ${todo.length}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
saveUsage();
saveTimings();

for (const [k, c] of todo.slice(0, 10)) console.log(`  ${k}.mp3  ${c.voice}  ${c.text}`);
console.log(`Generate ${done} clip (${(bytes / 1024 / 1024).toFixed(1)} MB, media ${(bytes / done / 1024).toFixed(1)} KB a clip).`);
console.log(`Caratteri usati questo mese: ${used()}. Elenco aggiornato: ${writeManifest()} clip presenti su ${wanted.size}.`);
