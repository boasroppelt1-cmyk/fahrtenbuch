# Fahrtenbuch

Web-App für Dienstfahrten mit dem Privat-PKW (Start, Ziele, km, CSV-Export, mehrere Personen).

- `src/index.js` – Cloudflare Worker (API + Login)
- `src/page.html` – Oberfläche
- `schema.sql` – Datenbank-Schema (D1)
- `wrangler.jsonc` – Worker-Einstellungen, D1-Bindung `DB`

Veröffentlicht wird über Cloudflare Workers Builds (Konto boasroppelt1) bei jedem Commit auf `neues-konto`. Datenbank und Tabellen werden automatisch angelegt.
Nötiges Secret: `SETUP_CODE` (mindestens 16 zufällige Zeichen).
Empfohlenes Secret: `LINK_SECRET` (langer Zufallswert, signiert die Druck-/CSV-Links; ohne ihn wird `SETUP_CODE` verwendet).
