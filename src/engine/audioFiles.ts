// File audio disponibili e loro salvataggio offline (cache del browser).
import { course } from './content.ts';

export const AUDIO_CACHE = 'audio'; // stesso nome usato da vite.config.ts per la cache dei file mp3

export const audioUrl = (key: string): string => `${import.meta.env.BASE_URL}audio/${course.lang}/${key}.mp3`;

let manifest: Promise<Set<string>> | undefined;

/** Chiavi dei file mp3 presenti. Il file con l'elenco si scarica solo la prima volta che serve. */
export const availableKeys = (): Promise<Set<string>> =>
  (manifest ??= import('../../content/en/audio-manifest.json').then(
    (m) => new Set(m.default as string[]),
    () => new Set<string>(),
  ));

let timings: Promise<Record<string, number[]>> | undefined;

/** Istanti delle parole per le frasi del lettore (elenco vuoto o assente: si evidenzia solo la frase). */
export const wordTimings = (): Promise<Record<string, number[]>> =>
  (timings ??= import('../../content/en/reading-timings.json').then(
    (m) => m.default as Record<string, number[]>,
    () => ({}),
  ));

/** Quanti file sono già salvati per l'uso offline. */
export async function cachedCount(): Promise<number> {
  if (!('caches' in globalThis)) return 0;
  const cache = await caches.open(AUDIO_CACHE);
  const keys = await availableKeys();
  const urls = new Set([...keys].map((k) => new URL(audioUrl(k), location.href).href));
  return (await cache.keys()).filter((r) => urls.has(r.url)).length;
}

/** Salva tutti i file mancanti, 6 alla volta. Restituisce quanti non è riuscito a scaricare. */
export async function downloadAll(onProgress: (done: number, total: number) => void): Promise<number> {
  const cache = await caches.open(AUDIO_CACHE);
  const queue = [...(await availableKeys())].map((k) => new URL(audioUrl(k), location.href).href);
  const total = queue.length;
  let done = 0;
  let failed = 0;
  async function worker() {
    for (let url = queue.pop(); url; url = queue.pop()) {
      try {
        if (!(await cache.match(url))) {
          const response = await fetch(url);
          if (!response.ok) throw new Error(String(response.status));
          await cache.put(url, response);
        }
      } catch {
        failed++;
      }
      onProgress(++done, total);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  return failed;
}
