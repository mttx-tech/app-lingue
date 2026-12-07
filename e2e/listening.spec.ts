// Le cinque attività di Ascolto. Si saltano se le clip non sono state generate.
import { readFileSync, readdirSync } from 'node:fs';
import { allClips } from '../src/engine/audio.ts';
import type { ListeningFile } from '../src/schema/content.ts';
import { expect, noHorizontalScroll, open, test } from './helpers.ts';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const files = readdirSync('content/en/listening').map((f) => read(`content/en/listening/${f}`) as ListeningFile);

test.beforeAll(async () => {
  const needed = await allClips(read('content/en/course.json').tts, [], [], files);
  const present = new Set<string>(read('content/en/audio-manifest.json'));
  test.skip([...needed.keys()].some((k) => !present.has(k)), 'clip di Ascolto non ancora generate');
});

const listen = (page: import('@playwright/test').Page) => page.getByRole('button', { name: /^Ascolta: / }).first();

test('coppie minime: spiegazione, ascolto e dieci domande', async ({ page }) => {
  await open(page, '#/listening/pairs/en.mp.ih-ee');
  await expect(listen(page)).toBeVisible();
  await noHorizontalScroll(page);
  await page.getByRole('button', { name: /Allenati/ }).click();
  for (let i = 0; i < 10; i++) {
    await expect(listen(page)).toBeVisible();
    await page.locator('.option').first().click();
    await page.getByRole('button', { name: /^(Avanti|Vedi il risultato)$/ }).click();
  }
  await expect(page.locator('main')).toContainText('/ 10');
});

test('ascolta e scegli e dettato fino al risultato', async ({ page }) => {
  await open(page, '#/listening/pick/A1');
  for (let i = 0; i < 8; i++) {
    await expect(listen(page)).toBeVisible();
    await page.locator('.option').first().click();
    await page.getByRole('button', { name: /^(Avanti|Vedi il risultato)$/ }).click();
  }
  await expect(page.locator('main')).toContainText('/ 8');

  await open(page, '#/listening/dictation/B1');
  for (let i = 0; i < 6; i++) {
    await page.locator('input.field').fill('xyz');
    await page.getByRole('button', { name: 'Controlla' }).click();
    await expect(page.locator('main')).toContainText('Sbagliato');
    await page.getByRole('button', { name: /^(Avanti|Vedi il risultato)$/ }).click();
  }
  await expect(page.locator('main')).toContainText('/ 6');
  await open(page, '#/progress');
  await expect(page.locator('.stats')).toContainText('1');
});

test('dialogo: testo nascosto finché non lo chiedi, riproduzione e domande', async ({ page }) => {
  await open(page, '#/listening/dialogue/en.dlg.a1-cafe');
  await expect(page.locator('main')).not.toContainText('What can I get you?');
  await page.getByRole('button', { name: 'Mostra il testo' }).click();
  await page.getByRole('button', { name: 'Mostra la traduzione' }).click();
  await expect(page.locator('main')).toContainText('What can I get you?');
  await page.getByRole('button', { name: /Ascolta il dialogo/ }).click();
  await expect(page.locator('.line.playing')).toHaveCount(1);
  await page.getByRole('button', { name: 'Un caffè piccolo e un croissant' }).click();
  await expect(page.locator('main')).toContainText('Corretto');
  await noHorizontalScroll(page);
});

test('shadowing: si scorrono le otto frasi', async ({ page }) => {
  await open(page, '#/listening/shadowing/B2');
  for (let i = 0; i < 7; i++) await page.getByRole('button', { name: 'Frase successiva' }).click();
  await page.getByRole('button', { name: 'Ho finito' }).click();
  await expect(page.locator('main')).toContainText('Serie completata');
});
