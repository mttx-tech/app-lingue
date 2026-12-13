import { expect, noHorizontalScroll, open, test } from './helpers.ts';

test('le sei sezioni si aprono senza scorrimento orizzontale', async ({ page }) => {
  await open(page);
  const nav = page.getByRole('navigation', { name: 'Sezioni' });
  for (const [link, title] of [
    ['Grammatica', 'Grammatica'],
    ['Leggi', 'Leggi'],
    ['Ascolto', 'Ascolto'],
    ['Vocabolario', 'Vocabolario'],
    ['Gioco', 'Gioco'],
    ['Home', 'Inglese'],
  ]) {
    await nav.getByRole('link', { name: link! }).click();
    await expect(page.locator('main h1')).toHaveText(title!);
    await noHorizontalScroll(page);
  }
});

test('lezione, scheda parola e progressi si leggono bene', async ({ page }) => {
  for (const hash of ['#/grammar/en.b2.modal-deduction', '#/vocab/food', '#/vocab/en.food.check', '#/progress']) {
    await open(page, hash);
    await noHorizontalScroll(page);
  }
  await open(page, '#/grammar/en.c1.inversion-negative');
  await expect(page.locator('main p em[lang=en]').first()).toBeVisible();
  await expect(page.locator('main')).not.toContainText('*');
});

test('grammatica: una tendina per livello, aperta quella in studio', async ({ page }) => {
  await open(page, '#/grammar');
  const levels = page.locator('details.level');
  await expect(levels).toHaveCount(6);
  await expect(levels.first()).toHaveAttribute('open', '');
  await expect(levels.first().locator('summary')).toContainText('0/12 completate');
  await expect(page.locator('details.level[open]')).toHaveCount(1);

  await levels.nth(2).locator('summary').click();
  await levels.nth(2).getByRole('link', { name: 'Il passivo' }).click();
  await page.getByRole('button', { name: 'Segna come completata' }).click();
  await page.getByRole('link', { name: '← Indietro' }).click();
  await expect(levels.nth(2)).toHaveAttribute('open', '');
  await expect(levels.nth(2).locator('summary')).toContainText('1/12 completate');
  await noHorizontalScroll(page);
});

test('il tema scuro resta dopo il ricaricamento', async ({ page }) => {
  await open(page, '#/progress');
  await page.getByRole('button', { name: 'Scuro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
