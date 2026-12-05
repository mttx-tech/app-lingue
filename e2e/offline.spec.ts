// Prove senza rete: il server viene spento davvero, non solo simulato.
import { preview, type PreviewServer } from 'vite';
import { expect, noHorizontalScroll, test, waitForServiceWorker, wordWithAudio } from './helpers.ts';

let server: PreviewServer | undefined;
const stop = async () => {
  await server?.close();
  server = undefined;
};
test.afterEach(stop);

async function start(port: number) {
  server = await preview({ preview: { port, strictPort: true }, logLevel: 'error' });
  return `http://localhost:${port}`;
}

test('a server spento: l’app si apre, si studia e i progressi restano', async ({ page, context }) => {
  const url = await start(4181);
  await page.goto(url);
  await waitForServiceWorker(page);
  await stop();
  await context.setOffline(true);
  await expect(page.evaluate(() => fetch('/non-esiste.txt').then(() => 'raggiunto', () => 'spento'))).resolves.toBe('spento');

  await page.goto(`${url}/#/grammar/en.b1.passive`);
  await page.reload();
  await expect(page.locator('main h1')).toHaveText('Il passivo');
  await page.getByRole('button', { name: 'Segna come completata' }).click();
  await page.goto(`${url}/#/vocab/engineering`);
  await expect(page.locator('main a.row').first()).toBeVisible();
  await noHorizontalScroll(page);
  await page.goto(`${url}/#/progress`);
  await page.reload();
  await expect(page.locator('.stats')).toContainText('1 / 58');
});

test('audio: scaricato una volta, suona anche a server spento', async ({ page, context }) => {
  const word = wordWithAudio();
  test.skip(!word, 'nessun file audio generato');
  test.setTimeout(300_000); // si scaricano tutte le clip (circa 4'145 file)
  const url = await start(4182);
  await page.goto(`${url}/#/progress`);
  await waitForServiceWorker(page);
  await page.getByRole('button', { name: 'Scarica tutto l’audio' }).click();
  await expect(page.getByRole('button', { name: '✓ Tutto l’audio è salvato' })).toBeVisible({ timeout: 240_000 });
  await stop();
  await context.setOffline(true);

  await page.goto(`${url}/#/vocab/${word!.id}`);
  await page.reload();
  await page.evaluate(() => {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      this.addEventListener('playing', () => (document.body.dataset.played = String(this.playbackRate)));
      return play.call(this);
    };
  });
  await page.getByRole('button', { name: /^Ascolta lentamente:/ }).first().click();
  await expect(page.locator('body')).toHaveAttribute('data-played', '0.75');
});
