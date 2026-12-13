import { readFileSync } from 'node:fs';
import { expect, open, test } from './helpers.ts';

test('backup: si esporta da un dispositivo e si importa su un altro', async ({ page, browser }, info) => {
  await open(page, '#/grammar/en.a1.to-be');
  await page.getByRole('button', { name: 'Segna come completata' }).click();
  await expect(page.locator('main')).toContainText('Completata');

  await open(page, '#/progress');
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Esporta backup' }).click()]);
  const file = info.outputPath('backup.json');
  await download.saveAs(file);
  expect(JSON.parse(readFileSync(file, 'utf8')).app).toBe('app-lingue');

  // «Altro dispositivo»: contesto nuovo, senza dati.
  const context = await browser.newContext({ baseURL: info.project.use.baseURL, locale: 'it-IT' });
  const other = await context.newPage();
  await open(other, '#/progress');
  await expect(other.locator('.stats')).toContainText('0 / 68');
  other.on('dialog', (dialog) => void dialog.accept());
  await other.locator('input[type=file]').setInputFiles(file);
  await expect(other.getByText('Backup importato correttamente.')).toBeVisible();
  await expect(other.locator('.stats')).toContainText('1 / 68');
  await context.close();
});

test('un file che non è un backup viene rifiutato senza cambiare nulla', async ({ page }) => {
  await open(page, '#/progress');
  await page.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
  await expect(page.getByText('non è un backup valido')).toBeVisible();
  await expect(page.locator('.stats')).toContainText('0 / 68');
});
