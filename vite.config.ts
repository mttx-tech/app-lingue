import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Percorsi relativi: funziona anche in una sottocartella di GitHub Pages.
  base: './',
  build: {
    rolldownOptions: {
      output: {
        // Codice, librerie e contenuti in file separati: un aggiornamento dei contenuti
        // non fa riscaricare il resto, e nessun file diventa troppo grande.
        codeSplitting: {
          groups: [
            { name: 'content-vocab', test: /content[\/].*[\/]vocab[\/]/, maxSize: 400_000 },
            // L'elenco dei file audio si carica a parte, solo quando serve un pulsante audio.
            { name: 'content-grammar', test: /content[\/](?!.*(audio-manifest|reading-timings))/, maxSize: 400_000 },
            { name: 'vendor', test: /node_modules/ },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'App Lingue',
        short_name: 'Lingue',
        description: 'Impara le lingue: prima la regola, poi l’allenamento.',
        lang: 'it',
        display: 'standalone',
        start_url: './',
        scope: './',
        background_color: '#FBFAF7',
        theme_color: '#FBFAF7',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Gli mp3 (circa 90 MB) avranno una strategia dedicata allo step 8.
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,woff2}'],
        // Audio: salvato al primo ascolto o con «Scarica l'audio» (Progressi); rangeRequests serve agli elementi audio.
        runtimeCaching: [
          {
            urlPattern: ({ url }: { url: URL }) => url.pathname.includes('/audio/'),
            handler: 'CacheFirst',
            options: { cacheName: 'audio', rangeRequests: true, cacheableResponse: { statuses: [200] } },
          },
        ],
      },
    }),
  ],
});
