# Repository- und CV-Quellenprüfung

**Prüfdatum:** 15.12.2026
**Lokaler Pfad:** `C:\Homelab to Homepage\NEUSTART\soc-analyst-portfolio`
**GitHub:** https://github.com/derFiSiker/soc-analyst-portfolio
**Umfang:** Ist-Zustand, CV-Faktenprüfung und lokale Bereinigung älterer statischer Ausgaben sowie veralteter Quell- und Upload-Anleitungen. Keine Remote-Änderung.

## Durchgeführt am 15.12.2026

- Gezielt gesichert unter `C:\Users\SOCMa\.copilot\session-state\fb2067b4-60ec-415f-87e9-9b905fdda57c\files\legacy-cleanup-backup-2026-12-15.zip`.
- Entfernt: `static-site/`, `source/static-site/`, `source/source-archive.zip`, `GITHUB_UPLOAD.md`, `source/IONOS_STATIC_DEPLOY.md` und `source/IONOS_UPLOAD_README.md`.
- Bereits entfernt: `cv-source/` und `reference/` waren im Arbeitsbaum nicht mehr vorhanden.
- Nicht entfernt: aktive Websitequellen, aktive CV-Assets, IONOS-Ausgabe, Workflows, Dokumentation und Evidenz.

## Repository-Ist-Zustand

- Lokaler Branch: `main`.
- `HEAD`: `4feb1e818afebc9cba6dfe6d9453e83fffd4ad0d` (`docs_cleanup`).
- `origin/main`: `07edb6c02c087cd63ebef4875d8218206c93c9a3` (`update_fallakten_baseline_documentation`).
- Lokal liegt `main` einen Commit vor `origin/main`.
- Remote: `origin` → `https://github.com/derFiSiker/soc-analyst-portfolio`.
- Es wurde keine Remote-Branch erstellt, kein Push ausgeführt und keine Datei aus dem Remote wiederhergestellt.

## Aktive Struktur

| Pfad | Einordnung |
|---|---|
| `source/client/` | editierbarer React/Vite-Client |
| `source/server/` | Express-Server |
| `source/shared/` | gemeinsame Konstanten und Typen |
| `source/deployment-assets/` | aktive Bilder und CV-PDF-Eingaben für den IONOS-Export |
| `source/client/public/assets/` | aktive Vite-Website-Assets |
| `source/ionos-static/` | aktuelles, generiertes IONOS-Deployment-Artefakt |
| `source/dist/` | lokaler generierter Vite-Build; ignoriert |
| `source/node_modules/` | lokale Abhängigkeiten; ignoriert |
| `docs/`, `evidence/`, `templates/`, `scripts/` | Projekt-, Labor- und Evidenzunterlagen |

## Build und Hosting

- `.github/workflows/soc-analyst-portfolio-build.yaml` setzt Node 22, installiert die Abhängigkeiten aus `source/pnpm-lock.yaml` und führt in `source/` `pnpm build:ionos` aus.
- Das Skript `source/scripts/build-ionos-static.mjs` erstellt ausschließlich `source/ionos-static/` als IONOS-Artefakt.
- `source/package.json` enthält `build`, `build:ionos` und `check`.
- Der Build löscht und ersetzt `source/ionos-static/` vollständig. Aktive lokale Änderungen dort sind deshalb vor einem erneuten Build zu sichern.
- Die beiden ehemaligen `static-site`-Bäume sind nicht die Uploadpfade des aktuellen Workflows.

## Lebenslauf-Auslieferung

Der Lebenslauf wird nicht mehr über statische CV-PDF-Dateien ausgeliefert. Die Website erzeugt die druckbare Lebenslaufansicht über die Druckfunktion aus dem Beruflichen Profil. ATS- und Portfolio-CV-PDF-Dateien wurden aus aktiven Assets und Deployment-Eingaben entfernt.

## Konsolidierte Fakten

- Name: Marco Lütkemüller
- Wohnort: Duisburg, NRW
- E-Mail: marco@derfisiker.de
- LinkedIn: https://www.linkedin.com/in/marco-l%C3%BCtkem%C3%BCller-53b0063ab/
- GitHub: https://github.com/derFiSiker/soc-analyst-portfolio
- SOXSIS GmbH, Moers: Betriebliches Pflichtpraktikum während der Umschulung, September 2024 bis April 2025.
- Menerga GmbH, Mülheim an der Ruhr: Elektroniker / IT-Infrastruktur, August 2018 bis März 2023.
- Umschulung Fachinformatiker für Systemintegration bei cimdata Bildungsakademie GmbH, September 2023 bis Januar 2026.
- AP2 schriftlich am 17.11.2025 nach attestiertem Krankheitstermin; mündliche Abschlussprüfung und Bekanntgabe des Ergebnisses am 13.01.2026; IHK-Abschluss Note 3.
- Ausbildung Elektroinstallateur bei Elektroinstallation-Kalitzky, 2000 bis 2003; IHK-Abschluss Juni 2003.
- Betriebspraktikum-Projekt `Roadmap zur Digitalisierung`: individuelles Pflichtprojekt, 40 Stunden, begleitet durch SOXSIS GmbH.
- TryHackMe Pre-SOC und SOC101 sind abgeschlossen.
- TryHackMe SOC-Level-1-Lernpfad: 58 %.
- CompTIA Network+: Prüfung vorgesehen für Januar 2027.

## Bereinigungsstatus

Die älteren statischen Ausgaben, das ältere Quell-/Deployment-ZIP und veraltete Upload-Anleitungen wurden entfernt. Die Entfernung ist im Git-Arbeitsbaum als Löschung sichtbar und kann aus dem oben genannten Backup wiederhergestellt werden.

Nicht entfernt wurden:

- Aktive IONOS-Ausgabe `source/ionos-static/`
- Aktive Build-Eingaben `source/deployment-assets/`
- Aktive öffentliche CV-Assets `source/client/public/assets/`
- Projekt-, Evidenz- und Dokumentationsunterlagen

## Verbleibende Empfehlungen

1. Vor dem nächsten IONOS-Build `source/ionos-static/` sichern, falls lokale Änderungen erhalten bleiben sollen.
2. `source/deployment-assets/` und `source/client/public/assets/` synchron halten.
3. Keine alten PDF-Dateien nach Dateinamen wieder einführen.
4. Vor Commit oder Push `git diff --stat` und `git status --short` prüfen.
