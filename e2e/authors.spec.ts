import { expect, noHorizontalScroll, open, test } from './helpers.ts';

test('autori: due gruppi, scheda con ritratto e testi, ritorno alla scheda', async ({ page }) => {
  await open(page, '#/');
  await page.getByRole('navigation', { name: 'Sezioni' }).getByRole('link', { name: 'Leggi' }).click();
  await page.getByRole('link', { name: 'Autori: letteratura e filosofia' }).click();
  await expect(page.locator('details.level summary h2')).toHaveText(['Letteratura', 'Filosofia']);
  await expect(page.locator('details.level[open]')).toHaveCount(0);
  await expect(page.locator('a.author')).toHaveCount(29);
  await noHorizontalScroll(page);

  await page.getByRole('heading', { name: 'Letteratura' }).click();
  await page.getByRole('link', { name: /William Shakespeare/ }).click();
  const portrait = page.getByRole('img', { name: 'Ritratto di William Shakespeare' });
  await expect.poll(() => portrait.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole('heading', { name: 'Brani originali' })).toBeVisible();
  await noHorizontalScroll(page);

  await page.getByRole('link', { name: /Sonnet 18/ }).click();
  await expect(page.locator('main')).toContainText('Sonnets');
  // Poesia: un verso per riga.
  const tops = await page.locator('.reader .block').first().locator('.sentence').evaluateAll((els) => els.map((e) => e.getClientRects()[0]!.top));
  expect(new Set(tops).size).toBe(tops.length);
  await noHorizontalScroll(page);
  await page.getByRole('link', { name: '← Indietro' }).click();
  await expect(page.locator('main h1')).toHaveText('William Shakespeare');
});

test('autori: i ritratti si caricano; Russell non ha brani originali', async ({ page }) => {
  await open(page, '#/authors');
  const portraits = page.locator('a.author img.portrait');
  await expect(portraits).toHaveCount(14);
  await expect.poll(() => portraits.evaluateAll((els) => els.filter((e) => (e as HTMLImageElement).naturalWidth > 0).length)).toBe(14);

  await open(page, '#/authors/en.author.russell');
  await expect(page.getByRole('heading', { name: 'Brani originali' })).toHaveCount(0);
  await noHorizontalScroll(page);
});

test('autori nuovi: senza ritratto (iniziali), opere spiegate e nessun brano originale', async ({ page }) => {
  await open(page, '#/authors/en.author.orwell');
  await expect(page.locator('main h1')).toHaveText('George Orwell');
  await expect(page.locator('main .portrait.initials')).toHaveText('GO');
  await expect(page.getByRole('heading', { name: 'Vita e pensiero' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Le opere: riassunto e spiegazione' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Brani originali' })).toHaveCount(0);
  await noHorizontalScroll(page);

  await page.getByRole('link', { name: /Animal Farm/ }).first().click();
  await expect(page.locator('main')).toContainText('Animal Farm');
  await page.getByRole('link', { name: '← Indietro' }).click();
  await expect(page.locator('main h1')).toHaveText('George Orwell');
});
