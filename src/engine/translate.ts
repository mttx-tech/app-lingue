// Traduzione online (MyMemory) per ciò che non abbiamo preparato. Nessuna chiave e nessun dato personale:
// si invia solo il testo selezionato. Uso anonimo: 5'000 caratteri al giorno, 500 byte a richiesta.

const ENDPOINT = 'https://api.mymemory.translated.net/get';
export const MAX_BYTES = 500;

export type Online = { it: string } | { error: string };

const entities: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' };
const decode = (text: string) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(amp|quot|apos|lt|gt);/g, (_, n: string) => entities[n]!)
    .trim();

const found = new Map<string, string>(); // non si richiede due volte la stessa cosa

export async function translateOnline(text: string): Promise<Online> {
  const known = found.get(text);
  if (known) return { it: known };
  if (new TextEncoder().encode(text).length > MAX_BYTES) return { error: 'Selezione troppo lunga: scegli meno di 500 caratteri.' };
  try {
    const url = `${ENDPOINT}?${new URLSearchParams({ q: text, langpair: 'en|it' })}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    const json = (await response.json()) as { responseStatus?: number | string; quotaFinished?: boolean; responseData?: { translatedText?: string } };
    const it = decode(json.responseData?.translatedText ?? '');
    if (json.quotaFinished || Number(json.responseStatus) === 429 || it.startsWith('MYMEMORY WARNING')) {
      return { error: 'Traduzioni gratuite di oggi finite. Riprova domani.' };
    }
    if (Number(json.responseStatus) !== 200 || !it) return { error: 'Traduzione non disponibile per questo testo.' };
    found.set(text, it);
    return { it };
  } catch {
    return { error: 'Traduzione online non disponibile: controlla la connessione.' };
  }
}
