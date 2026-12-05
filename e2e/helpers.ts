import { expect, test as base, type Page } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Come `test`, ma fallisce se l'app scrive errori nella console. */
export const test = base.extend<{ page: Page }>({
  page: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error' && !m.text().includes('ERR_INTERNET_DISCONNECTED')) errors.push(m.text());
    });
    await use(page);
    expect(errors, 'errori in console').toEqual([]);
  },
});
export { expect };

export const open = async (page: Page, hash = '') => {
  await page.goto(`/${hash}`);
  await expect(page.locator('main h1')).toBeVisible();
};

export const noHorizontalScroll = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'scorrimento orizzontale').toBe(true);

const read = (file: string) => JSON.parse(readFileSync(file, 'utf8'));

export const placement: { questions: { level: string; answer: string }[] } = read('content/en/placement.json');

/** Una parola del vocabolario il cui audio è già stato generato (se ce n'è una). */
export function wordWithAudio(): { id: string; en: string } | undefined {
  const voice: string = read('content/en/course.json').tts.voice;
  const present = new Set<string>(read('content/en/audio-manifest.json'));
  const key = (text: string) => createHash('sha1').update(`${voice}\n${text.trim().replace(/\s+/g, ' ')}`).digest('hex');
  const dir = 'content/en/vocab';
  return readdirSync(dir)
    .flatMap((f) => read(join(dir, f)).words as { id: string; en: string; examples: { en: string }[] }[])
    .find((w) => present.has(key(w.en)) || w.examples.some((e) => present.has(key(e.en))));
}

/** Aspetta che il service worker controlli la pagina (condizione per l'uso offline). */
export async function waitForServiceWorker(page: Page) {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    }
  });
}
