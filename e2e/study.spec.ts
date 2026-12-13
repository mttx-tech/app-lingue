import type { Page } from '@playwright/test';
import { expect, open, placement, test } from './helpers.ts';

/** Risponde a una domanda qualunque (giusta o no) e passa alla successiva. */
async function answerAndContinue(page: Page) {
  const field = page.locator('input.field:not([readonly])');
  const tile = page.locator('.tiles:not(.answer) .tile:not([disabled])');
  const option = page.locator('.option:not([disabled])');
  await expect(field.or(tile).or(option).first()).toBeVisible();
  if (await field.count()) {
    await field.fill('xyz');
    await page.getByRole('button', { name: 'Controlla' }).click();
  } else if (await tile.count()) {
    while (await tile.count()) await tile.first().click();
    await page.getByRole('button', { name: 'Controlla' }).click();
  } else {
    await option.first().click();
  }
  await page.getByRole('button', { name: /^(Avanti|Vedi il risultato)$/ }).click();
}

test('test di piazzamento: salva il livello e imposta il grado del Gioco', async ({ page }) => {
  await open(page);
  await page.getByRole('link', { name: 'Fai il test di piazzamento' }).click();
  await page.getByRole('button', { name: 'Inizia il test' }).click();
  for (const q of placement.questions) {
    const right = q.level === 'A1' || q.level === 'A2';
    await page.getByRole('button', { name: right ? q.answer : 'Non lo so', exact: true }).click();
    await page.getByRole('button', { name: /^(Avanti|Vedi il risultato)$/ }).click();
  }
  await expect(page.locator('main')).toContainText('Livello di partenza consigliato: B1');
  await open(page, '#/game');
  await expect(page.getByRole('button', { name: 'Intermedio' })).toHaveAttribute('aria-pressed', 'true');
});

test('lezione completata: esercizi, ripasso e progressi restano dopo il ricaricamento', async ({ page }) => {
  await open(page, '#/grammar/en.a1.to-be/exercises');
  for (let i = 0; i < 12; i++) await answerAndContinue(page);
  await expect(page.locator('main')).toContainText('Risposte giuste:');
  await page.getByRole('button', { name: 'Segna come completata' }).click();
  await expect(page.locator('main')).toContainText('Lezione completata');

  await page.reload();
  await open(page, '#/progress');
  await expect(page.locator('.stats')).toContainText('1 / 68');

  await open(page, '#/game/review');
  await expect(page.locator('main')).toContainText('Scheda 1 di 1');
});

test('ripasso di una parola: il voto la rimanda a un altro giorno', async ({ page }) => {
  await open(page, '#/vocab/en.food.check');
  await page.getByRole('button', { name: 'Aggiungi al ripasso' }).click();
  await open(page, '#/game/review');
  await page.getByRole('button', { name: 'Mostra la risposta' }).click();
  await page.getByRole('button', { name: /Bene/ }).click();
  await expect(page.locator('main')).toContainText('Ripasso finito');
  await open(page, '#/');
  await expect(page.getByRole('link', { name: /Ripasso del giorno/ })).toContainText('0 schede');
});

test('partita: assegna punti e resta nei progressi', async ({ page }) => {
  await open(page, '#/grammar/en.a1.to-be');
  await page.getByRole('button', { name: 'Segna come completata' }).click();
  await open(page, '#/game/translate');
  await expect(page.locator('main')).toContainText('Domanda 1 di');
  const total = Number((await page.locator('main').innerText()).match(/Domanda 1 di (\d+)/)![1]);
  for (let i = 0; i < total; i++) await answerAndContinue(page);
  await expect(page.locator('main h1')).toHaveText('Risultato');
  await expect(page.locator('.stats')).toContainText(`/ ${total}`);
  await page.reload();
  await open(page, '#/progress');
  await expect(page.locator('.stats')).toContainText('1');
});
