# Installare App Lingue

## PC (Windows), senza pubblicare nulla

1. Nella cartella dell'app, in PowerShell:

   ```powershell
   npm run build
   ```

   ```powershell
   npm run preview -- --port 4173 --strictPort
   ```

2. Apri `http://localhost:4173` in Edge.
3. Menu `…` in alto a destra → **App** → **Installa questo sito come app** (o l'icona di installazione nella barra dell'indirizzo).
4. Apri l'app installata → **Home → Progressi e backup → Scarica tutto l'audio**.
5. Ora puoi chiudere PowerShell: l'app si apre anche senza il server.

Usa sempre la porta 4173: i progressi sono legati all'indirizzo, e cambiandolo l'app risulterebbe vuota.

**Aggiornare l'app** dopo una modifica: rifai il punto 1, apri l'app con il server acceso, poi chiudila e riaprila.

**Prima di cancellare i dati di Edge o disinstallare:** esporta un backup da Progressi.

## Android

Serve un indirizzo HTTPS (connessione protetta) oppure il collegamento via cavo USB al PC. Da definire allo step 11.

## Passare i progressi tra PC e telefono

Progressi → **Esporta backup** su un dispositivo, trasferisci il file, **Importa backup** sull'altro. L'importazione sostituisce i progressi presenti.
