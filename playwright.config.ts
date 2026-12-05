// Test "come farebbe una persona", sul programma vero (build + vite preview).
// Usa Microsoft Edge già installato: non serve scaricare altri browser.
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  fullyParallel: true,
  workers: 3,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173', channel: 'msedge', locale: 'it-IT', trace: 'retain-on-failure' },
  projects: [
    { name: 'telefono', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    // Sul PC si ripete solo la navigazione.
    { name: 'pc', use: { viewport: { width: 1280, height: 800 } }, testMatch: /navigation\.spec\.ts/ },
  ],
  webServer: { command: 'npm run preview -- --port 4173 --strictPort', url: 'http://localhost:4173', reuseExistingServer: false },
});
