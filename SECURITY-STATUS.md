# SECURITY-STATUS

- Geprüfte Regelversion: 1.0 (Vollprüfung R1–R7)
- Letzte Prüfung: 2026-12-15
- Ampel: Grün (nach Merge dieses PRs und Setzen von LINK_SECRET)

## Befunde und Stand
| Schwere | Regel | Stelle | Problem | Stand |
|---|---|---|---|---|
| Hoch | R2 | /api/setup | Einrichtungscode ohne Sperre beliebig oft probierbar; mit dem Code lassen sich Konten anlegen und – weil er auch die Druck-/CSV-Links signiert – fremde Fahrten abrufen | behoben: Sperre nach 8 Fehlversuchen/15 Min.; eigenes `LINK_SECRET` möglich |
| Mittel | R2 | /api/login | Sperre nur pro IP, verteilte Passwort-Angriffe möglich; Antwortzeit verriet, ob ein Name existiert | behoben: zusätzlich Sperre pro Anmeldename, gleiche Rechenzeit |
| Niedrig | R3 | CSV-Export | Formel-Injection in Excel (=, +, -, @) | behoben: Schutz-Apostroph, wird beim Re-Import entfernt |
| Niedrig | R4 | Header | HSTS fehlte | behoben |

## In Ordnung
Passwörter PBKDF2 100k + Salt, Sessions als Hash, Cookie HttpOnly/Secure/SameSite,
alle SQL-Abfragen parametrisiert und auf user_id beschränkt, Origin-Prüfung,
Ausgaben escaped, CSP/X-Frame-Options gesetzt, keine Secrets in Code oder Git-Historie,
keine Abhängigkeiten.

## Bekannte Restrisiken
- Sperre pro Name: Jemand kann ein Konto durch Fehlversuche 15 Min. aussperren.
- `script-src 'unsafe-inline'` in der CSP (Oberfläche nutzt Inline-Skripte).

## To-dos für mich
- Secret `LINK_SECRET` (z. B. 40 Zufallszeichen) im Cloudflare-Worker setzen.
- Prüfen, dass `SETUP_CODE` lang und zufällig ist (nicht nur Ziffern).
