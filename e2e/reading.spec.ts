import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, noHorizontalScroll, open, test } from './helpers.ts';

// MyMemory è simulato: i test non devono dipendere da internet né consumare il limite giornaliero.
test.use({ serviceWorkers: 'block' });

const STORY = '#/reading/en.reading.missed-train';

test('lettura: traduzione al tocco, Da Imparare e ripasso', async ({ page }) => {
  await open(page, '#/');
  await page.getByRole('navigation', { name: 'Sezioni' }).getByRole('link', { name: 'Leggi' }).click();
  await page.getByRole('link', { name: 'Letture e dialoghi' }).click();
  // I testi sono raccolti in tendine per livello: quella in studio è già aperta.
  await expect(page.locator('details.level[open] summary h2')).toHaveText('A1');
  const story = page.getByRole('link', { name: 'The Missed Train' });
  if (!(await story.isVisible())) await page.locator('details.level', { has: page.locator('a[href="#/reading/en.reading.missed-train"]') }).locator('summary').click();
  await story.click();
  await noHorizontalScroll(page);

  // «hurry» fa parte di un'espressione: si vedono l'espressione e la parola.
  await page.locator('.word', { hasText: 'hurry' }).click();
  const sheet = page.getByRole('dialog', { name: 'Traduzione' });
  await expect(sheet).toContainText('in fretta');
  await expect(sheet).toContainText('fretta');
  await sheet.getByRole('button', { name: '＋ Da Imparare' }).first().click();
  await expect(sheet.getByRole('button', { name: '✓ In Da Imparare' })).toBeVisible();
  await sheet.getByText('Frase intera').click();
  await expect(sheet).toContainText('Si vestì in fretta');
  await noHorizontalScroll(page);

  await open(page, '#/saved');
  await expect(page.locator('main')).toContainText('in a hurry');
  await page.reload();
  await page.getByRole('link', { name: 'Ripassa' }).click();
  await expect(page.locator('main')).toContainText('Da Imparare');
  await page.getByRole('button', { name: 'Mostra la risposta' }).click();
  await expect(page.locator('main')).toContainText('in fretta');

  await open(page, '#/saved');
  await page.getByRole('button', { name: 'Togli: in a hurry' }).click();
  await expect(page.locator('main')).toContainText('Ancora niente');
});

/** Seleziona dalla parola `from` alla parola `to`, come farebbe il mouse o il dito. */
async function select(page: import('@playwright/test').Page, from: string, to: string) {
  await page.evaluate(([a, b]) => {
    const words = [...document.querySelectorAll('.word')];
    const range = document.createRange();
    range.setStartBefore(words.find((w) => w.textContent === a)!.firstChild!.parentNode!);
    range.setEndAfter(words.find((w) => w.textContent === b)!);
    document.getSelection()!.removeAllRanges();
    document.getSelection()!.addRange(range);
  }, [from, to]);
}

test('selezione libera: tradotta online solo se non è preparata', async ({ page }) => {
  const asked: string[] = [];
  await page.route('https://api.mymemory.translated.net/**', (route) => {
    asked.push(new URL(route.request().url()).searchParams.get('q')!);
    return route.fulfill({ json: { responseStatus: 200, responseData: { translatedText: 'traduzione di prova &amp; basta' } } });
  });
  await open(page, STORY);
  const button = page.getByRole('button', { name: 'Traduci la selezione' });
  const sheet = page.getByRole('dialog', { name: 'Traduzione' });

  await select(page, 'job', 'interview');
  await button.click();
  await expect(sheet).toContainText('colloquio di lavoro');
  expect(asked).toEqual([]);

  await sheet.getByRole('button', { name: 'Chiudi la traduzione' }).click();
  await select(page, 'wanted', 'take');
  await button.click();
  await expect(sheet).toContainText('traduzione di prova & basta');
  await expect(sheet).toContainText('MyMemory');
  expect(asked).toEqual(['wanted to take']);
  await sheet.getByRole('button', { name: '＋ Da Imparare' }).click();
  await expect(sheet.getByRole('button', { name: '✓ In Da Imparare' })).toBeVisible();
});

test('dialogo: nomi, traduzione e parola toccata sempre visibile', async ({ page }) => {
  await open(page, '#/reading/en.reading.weekend-plans');
  await expect(page.locator('.reader')).toContainText('Emma');
  await noHorizontalScroll(page);
  await page.getByRole('button', { name: 'Mostra la traduzione' }).click();
  await expect(page.locator('.reader')).toContainText('Ci vediamo alle otto in punto!');

  const word = page.locator('.word', { hasText: 'oversleep' });
  await word.click();
  const sheet = page.getByRole('dialog', { name: 'Traduzione' });
  await expect(sheet).toContainText('dormire troppo');
  await expect.poll(async () => (await word.boundingBox())!.y + (await word.boundingBox())!.height <= (await sheet.boundingBox())!.y).toBe(true);
  await noHorizontalScroll(page);
});

/** Le frasi del lettore hanno l'audio solo dopo `generate-audio`. */
function hasAudio(): boolean {
  const read = (file: string) => JSON.parse(readFileSync(file, 'utf8'));
  const voice: string = read('content/en/course.json').tts.voice;
  const first: string = read('content/en/reading/missed-train.json').sentences[0].en;
  return read('content/en/audio-manifest.json').includes(createHash('sha1').update(`${voice}\n${first}`).digest('hex'));
}

test('ascolto: la frase e la parola si evidenziano, la velocità resta scelta', async ({ page }) => {
  test.skip(!hasAudio(), 'audio dei testi non ancora generato');
  await open(page, STORY);
  await page.getByRole('slider').fill('0.5');
  await expect(page.locator('.player output')).toHaveText('0.50×');
  await page.getByRole('button', { name: '▶ Ascolta' }).click();
  await expect(page.locator('.sentence.playing')).toContainText('Laura had a job interview');
  await expect(page.locator('.word.spoken')).toHaveCount(1);
  await page.getByRole('button', { name: '❚❚ Pausa' }).click();
  await expect(page.getByRole('button', { name: '▶ Ascolta' })).toBeVisible();
  await noHorizontalScroll(page);
  await page.reload();
  await expect(page.locator('.player output')).toHaveText('0.50×');
});
