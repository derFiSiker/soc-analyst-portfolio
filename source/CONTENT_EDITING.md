# Website-Inhalte selbst pflegen

Diese Anleitung beschreibt die aktive Website unter `source/`. Die wichtigsten Texte stehen in `client/src/content/portfolioContent.ts`. Einige Inhalte liegen jedoch direkt in React-Komponenten oder in der HTML-Vorlage; die jeweiligen Stellen sind unten aufgeführt.

## Schnellstart

1. Öffne den Ordner `source/` im Editor.
2. Bearbeite für normale Seitentexte `client/src/content/portfolioContent.ts`.
3. Ändere in der Regel sowohl `de` als auch `en` und lasse die technischen Schlüssel und IDs unverändert.
4. Prüfe die Änderung lokal mit den Befehlen unter [Lokal prüfen und bauen](#lokal-prüfen-und-bauen).

Die Startseite und die Detailseiten lesen Inhalte über `portfolioContent[language]`. Die Sprachumschaltung bietet derzeit `de` und `en` an.

## Wo welcher Inhalt gepflegt wird

| Website-Bereich | Datei und Stelle | Änderbare Inhalte und Hinweise |
| --- | --- | --- |
| Startseite | `client/src/content/portfolioContent.ts` → `de` / `en` → `hero`, `profile`, `skills`, `learning`, `writing`, `contact`, `terminal` | Überschriften, Einleitungen, Profiltexte, Fähigkeiten, Lernstationen, Artikel, Kontakttexte und Terminal-Antworten. Deutsch und Englisch parallel pflegen. Fallakten im Lernpfad sind eigene Homelab-Übungen und müssen mit realistischem Status gepflegt werden. |
| Lebenslauf / CV-Bereich | `client/src/content/portfolioContent.ts` → `de.cv` / `en.cv`; Darstellung in `client/src/pages/Home.tsx` | Überschrift, Kurzprofil, Berufserfahrung, Kompetenzen, Projekte und Ausbildung je Sprache. Beide `cv`-Objekte parallel pflegen. Der PDF-Button öffnet den Browser-Druckdialog; dort „Als PDF speichern“ wählen. Drucklayout und ausgeblendeter Skills-Block liegen in `client/src/index.css`. |
| Stack im Hero | `client/src/content/portfolioContent.ts` → `stack` | Die Stack-Liste ist derzeit außerhalb von `de` und `en` definiert und daher für beide Sprachen gemeinsam. Sie wird mit den Symbolen in `client/src/pages/Home.tsx` kombiniert; beim Ändern der Anzahl auch `stackIcons` dort beachten. |
| Projektübersicht: Labor 00 | `client/src/content/portfolioContent.ts` → `projects.platform` in `de` und `en` | Titel, Kurzbeschreibung, Tags und Status des hervorgehobenen Plattformprojekts. Das Bild wird separat in `Home.tsx` als `platformImage` festgelegt. Der Kartenlink in `ProjectSection.tsx` führt fest auf `case-studies/lab-00-foundation/`; die Daten-Eigenschaft `target` ändert diesen Link momentan nicht. |
| Projektübersicht: Case-Study-Karten | `client/src/content/portfolioContent.ts` → `projects.cases[]` in `de` und `en` | Je Karte: `id`, `title`, `summary`, `tags`, `state` und `date`. Die Karten rendert `client/src/components/ProjectSection.tsx`. Die `id` erzeugt den Detailseiten-Link und muss mit einem Case-Study-Datensatz übereinstimmen. Fehlt eine kuratierte Karte, ergänzt `ProjectSection.tsx` sie automatisch aus dem Front-Matter der Fallakte. |
| Case-Study-Details | `client/src/content/portfolioContent.ts` → `caseStudies[]` in `de` und `en` | Pro Studie: `kind`, `title`, `lead`, `environment`, `scenarioTitle` / `scenario`, `methodTitle` / `method`, `findingsTitle` / `findings`, `lessons` und `tools`. Die Startseite und `client/src/pages/CaseStudyPage.tsx` verwenden diese Datensätze. IDs müssen in beiden Sprachen gleich bleiben. |
| Room-00-Architektur und Detailseiten-Labels | `client/src/pages/CaseStudyPage.tsx` → `labels` sowie der Abschnitt `room00-architecture` | Die Architekturtexte und Diagrammbeschriftungen sind lokale deutsche und englische Werte in dieser Komponente, nicht in `portfolioContent.ts`. Dort stehen auch allgemeine Detailseiten-Labels wie „Environment“, „Evidence artifacts“ und die Artefakt-Hinweise. Bei Änderungen beide Sprachvarianten pflegen. Die Architektursektion wird nur für die ID `siem-implementation` angezeigt. |
| Fallakten (Markdown-Seiten) | `docs/fallakten/Fallakte NN-NNN.md` (Front-Matter + Inhalt); Vorlage `templates/FALLAKTE-TEMPLATE.md` | Jede Fallakte ist eine Markdown-Datei mit YAML-Front-Matter. Der Build erzeugt daraus automatisch Manifest, Route und statische Seite – eine Code-Änderung ist nicht nötig. Pflichtfelder: `id`, `number`, `title`, `status`, `date`. Optional: `statusKey`, `tags`, `attack`, `variant` (`foundation` oder `network`), `stamp`, `repo`, `description`, `summary`, `summaryEn`. Evidenzregister als 4-Spalten-Tabelle `ID \| Beleg \| Quelle \| Aussage`. |
| Navigation und gemeinsame Website-Texte | `client/src/content/portfolioContent.ts` → `navigation`, `menuOpen`, `menuClose`, `brandBackToTop`, `footer` sowie Teile von `contact` | Bezeichnungen der Startseiten-Navigation, Menütexte und Footer-Text „Nach oben“. Die Navigation wird in `client/src/pages/Home.tsx` gerendert. Einige Texte bleiben direkt in Komponenten fest eingetragen, etwa Impressum-/Datenschutzlinks und die Abschnittslabels `ENVIRONMENT`, `LESSONS LEARNED` und `TOOLS` in `Home.tsx`. Für die Case-Study-Navigation siehe die `labels` in `CaseStudyPage.tsx`. |
| Impressum und Datenschutz | `client/src/pages/LegalPage.tsx` | Inhalte liegen direkt in den Komponenten `ImprintContent` und `PrivacyContent`. Die Rechtsseiten sind derzeit deutsch und haben keine Sprachumschaltung. |
| SEO und Browsertexte | `client/index.html` | `<title>`, Meta-Beschreibung, Keywords, Open-Graph- und Twitter-Texte, Sprache und Favicon. Diese Angaben sind statisch und wechseln nicht mit der Seitensprache. |
| GitHub- und Formular-Konfiguration | `client/src/config/siteConfig.ts` | `caseRepositorySlugs` ordnet Case-Study-IDs den GitHub-Repository-Slugs zu. `formspreeEndpoint` konfiguriert das Kontaktformular. Die Beschriftungen des Formulars liegen hingegen in `portfolioContent.ts`. |

## Deutsch und Englisch bearbeiten

Die zentrale Inhaltsdatei enthält zwei Objekte mit gleicher Schlüsselstruktur: `de` und `en`. Ändere den Textwert, nicht den Schlüssel. Wenn ein Eintrag in einer Sprache hinzukommt, ergänze die entsprechende Struktur auch in der anderen Sprache.

Beispiel: Eine Beschriftung der Hero-Schaltfläche ändern:

```ts
// in de.hero
inspect: "Case Studies ansehen",

// in en.hero
inspect: "Inspect case studies",
```

Die Werte können beispielsweise so angepasst werden:

```ts
// Beispieländerung in de.hero
inspect: "Projekte entdecken",

// passende Beispieländerung in en.hero
inspect: "Explore projects",
```

Die Startseite und Case-Study-Seite lesen und speichern die Auswahl unter dem Local-Storage-Schlüssel `marco-soc-language`. Dadurch bleibt die zuletzt gewählte Sprache im selben Browser erhalten. Neue Übersetzungen in `portfolioContent.ts` werden über `portfolioContent[language]` ausgewählt. Texte, die direkt in `CaseStudyPage.tsx`, `Home.tsx` oder `LegalPage.tsx` stehen, folgen nicht automatisch dieser Struktur.

## Projektkarte ändern

Suche in `portfolioContent.ts` unter `de.projects.cases` beziehungsweise `en.projects.cases` nach der Karte anhand ihrer `id`. Ändere in beiden Sprachbereichen die passenden sichtbaren Felder. Zum Beispiel kann für `network-discovery` Titel und Zusammenfassung angepasst werden:

```ts
// Ausschnitt aus de.projects.cases
{
  id: "network-discovery", // unverändert lassen
  title: "Network Discovery Monitoring",
  summary: "Netzwerkerkundung als nachvollziehbaren Detection-Fall dokumentieren.",
  tags: ["Kali Linux", "Wazuh", "Wireshark"],
  state: "Dokumentiert",
  date: "Dezember 2025",
}
```

Übernimm dieselbe `id` und dieselbe Datenstruktur in `en.projects.cases`, aber mit englischen Texten. Eine Änderung an dieser Karte ändert nicht automatisch die Detailseite; deren Inhalte stehen zusätzlich in `caseStudies[]`.

## Case Study ändern oder hinzufügen

### Bestehende Case Study

Suche die Studie über `id` in `de.caseStudies` und `en.caseStudies`. Ändere die gewünschten Textfelder in beiden Datensätzen. IDs und die Struktur der Felder beibehalten: Die Detailseite findet den Eintrag anhand der URL-ID. Die Projektkarte in `projects.cases[]` ist ein eigener Eintrag und muss separat gepflegt werden.

### Neue Case Study

Für eine neue, über die Projektübersicht erreichbare Detailseite sind folgende Stellen miteinander verbunden:

1. Ergänze einen Karteneintrag in `de.projects.cases[]` und `en.projects.cases[]`.
2. Ergänze den Detaildatensatz in `de.caseStudies[]` und `en.caseStudies[]` mit derselben neuen `id`.
3. Ergänze diese ID in `caseStudyIds` in `scripts/build-ionos-static.mjs`. Das Skript erzeugt daraus die statischen Detailseiten für den IONOS-Export.
4. Wenn ein GitHub-Repository verlinkt werden soll, ergänze die ID und den Repository-Slug in `caseRepositorySlugs` in `client/src/config/siteConfig.ts`. Ohne Zuordnung wird kein Repository-Link für diese Studie angezeigt.
5. Prüfe Karte, Detailseite und direkten Aufruf der URL `/case-studies/<id>/` in beiden Sprachen.

Die ältere Room-00-Architektur erscheint bei `siem-implementation`. Die hervorgehobene Projektkarte führt dagegen auf die direkt eingebundene Fallakte unter `lab-00-foundation`.

## Schreibstil

Website-Texte, Dokumentationen und LinkedIn-Beiträge sollen natürlich und sachlich klingen. Schreibe klar und knapp, wie über die eigene technische Arbeit. Verwende normale Satzzeichen und zurückhaltende Formatierung. Vermeide künstliche Einleitungen und Zusammenfassungen, wiederkehrende Standardformulierungen, unnötige Gedankenstriche, dekorative Zeichen, HTML-Zeichenreferenzen und übermäßigen Fettdruck. Behaupte keine Ergebnisse oder Belege, die nicht dokumentiert sind. Historische Angaben und ihre zeitliche Einordnung bleiben erhalten.

Für LinkedIn-Beiträge dient `../templates/LINKEDIN-PUBLICATION.md` als Ausgangspunkt. Passe den Aufbau an den tatsächlichen Inhalt an. Ein Laboraufbau muss nicht als Angriffssimulation dargestellt werden.

## Bilder und andere Assets

Die vom Client direkt verwendeten öffentlichen Dateien liegen unter `client/public/assets/`. Im Code werden sie typischerweise mit einem absoluten Website-Pfad referenziert, zum Beispiel:

```tsx
<img src="/assets/marco-signal-logo.png" alt="" />
```

Das Room-00-Projektbild ist in `client/src/pages/Home.tsx` als `platformImage` angegeben. Das Hero-Hintergrundbild ist in `client/src/index.css` referenziert. Logos und der Portfolio-CV werden außerdem in `Home.tsx`, `ProjectSection.tsx` und `CaseStudyPage.tsx` verwendet. Bei einem neuen Asset zuerst die Datei unter `client/public/assets/` ablegen und die Referenz auf `/assets/dateiname.ext` setzen.

Der IONOS-Export läuft über `scripts/build-ionos-static.mjs`. Er kopiert `dist/public` nach `ionos-static`, überträgt danach aber zusätzlich eine festgelegte Dateiliste aus `deployment-assets/` in `ionos-static/assets/`. Diese Kopien überschreiben gleichnamige Dateien aus dem Client-Build. Wenn eines der dort gelisteten Assets geändert wird, müssen deshalb `client/public/assets/` und `deployment-assets/` synchron gehalten werden. Neue Dateien unter `client/public/assets/` werden vom Vite-Build mitkopiert; zusätzliche Einträge in der Exportliste sind nur nötig, wenn die Datei gezielt aus `deployment-assets/` kopiert werden soll.

Das Hero-Bild wird in Desktop- und Mobilansicht direkt aus `client/public/assets/marco-soc-hero.jpg` geladen.

## Projekt- und Repository-Links

- Die `id` einer Karte in `projects.cases[]` wird als Pfad unter `case-studies/` verwendet.
- Dieselbe ID muss in `caseStudies[]` in beiden Sprachen vorkommen.
- `caseRepositorySlugs` in `client/src/config/siteConfig.ts` ordnet IDs den Repository-Namen zu. Der Link wird nur für IDs mit einer solchen Zuordnung angezeigt.
- `caseStudyIds` in `scripts/build-ionos-static.mjs` steuert, für welche IDs das Exportskript physische `index.html`-Dateien erzeugt. Eine neue Studie muss dort ergänzt werden, damit der IONOS-Export einen direkten Seitenpfad enthält.
- Der hervorgehobene Labor-00-Kartenlink ist in `client/src/components/ProjectSection.tsx` fest auf `case-studies/lab-00-foundation/` gesetzt.

## Kontaktformular konfigurieren

Der Formspree-Endpunkt steht in `client/src/config/siteConfig.ts`:

```ts
export const formspreeEndpoint = "https://formspree.io/f/mdegqobz";
```

`hasFormspreeEndpoint()` erkennt den Platzhalter `YOUR_FORM_ID` als nicht eingerichtete Konfiguration. Die sichtbaren Feldnamen, Platzhalter und Rückmeldungen bearbeitest du in `contact` in beiden Sprachobjekten von `portfolioContent.ts`.

Der Empfänger wird nicht in der Website konfiguriert: Er muss für das Formular im Formspree-Konto eingetragen und dort gegebenenfalls bestätigt werden. Im Repository ist keine IONOS-Mailbox-Adresse als Formularziel hinterlegt; trage deshalb nur die tatsächlich gewünschte und bestätigte Adresse im Provider-Konto ein. Die Website sendet die Formulardaten clientseitig an den Formspree-Endpunkt und benötigt dafür keinen SMTP-Zugang oder Mailbox-Schlüssel im Frontend. Solange `YOUR_FORM_ID` noch im Code steht, ist keine echte Übermittlung eingerichtet. Eine erfolgreiche Anzeige nach einer Testübermittlung ist erst nach Konfiguration des echten Formulars prüfbar; der lokale Build bestätigt keine E-Mail-Zustellung.

## Lokal prüfen und bauen

Die folgenden Befehle im Verzeichnis `source/` ausführen. Die Skripte sind in `package.json` definiert; die Projektkonfiguration verwendet pnpm und enthält `pnpm-lock.yaml`.

```sh
npm run dev
npm run check
npm run build
npm run build:ionos
```

- `npm run dev` startet den Vite-Entwicklungsserver.
- `npm run check` führt TypeScript ohne Ausgabe von Build-Dateien aus.
- `npm run build` erstellt den Produktionsbuild unter `dist/public` und den Server-Build unter `dist/`.
- `npm run build:ionos` baut zuerst die Website und erzeugt danach den uploadfertigen Ordner `ionos-static/`. Der Export ersetzt dessen bisherigen Inhalt.

Der GitHub-Actions-Workflow `../.github/workflows/soc-analyst-portfolio-build.yaml` (relativ zu `source/`) führt den IONOS-Build im Verzeichnis `source/` aus und lädt `source/ionos-static` als Deployment-Artefakt hoch. Die Ordner `static-site/` sind nicht der in diesem Workflow konfigurierte Uploadpfad.

## Nach einer Änderung prüfen

- Startseite in Deutsch und Englisch laden und die geänderten Texte prüfen.
- Bei Projektänderungen kontrollieren, ob Titel, Status, Datum, Tags und Link wie erwartet angezeigt werden.
- Bei Case-Study-Änderungen sowohl die Karte als auch die direkte Detailseite öffnen; Sprachumschaltung und Inhalte in beiden Sprachen prüfen.
- Bei neuen Assets Desktop- und Mobilansicht prüfen und sicherstellen, dass im Build keine Datei fehlt.
- Bei neuen Case Studies den direkten Seitenpfad auch im erzeugten `ionos-static/` prüfen.
- Bei Kontaktformularänderungen prüfen, ob der Formspree-Endpunkt eingerichtet ist und die Erfolg-/Fehlermeldungen in der gewählten Sprache erscheinen.
- `npm run check` und für die Veröffentlichung `npm run build:ionos` erfolgreich ausführen.
