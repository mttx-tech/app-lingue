import '@fontsource-variable/inter';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App.tsx';
import { syncCards } from './db/srs.ts';
import './ui/styles.css';

registerSW({ immediate: true });
// Chiede al browser di non cancellare i progressi se lo spazio scarseggia.
void navigator.storage?.persist?.();
void syncCards();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
