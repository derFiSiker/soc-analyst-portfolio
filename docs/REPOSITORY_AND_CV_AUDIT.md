# Repository- und CV-Quellenprüfung

**Stand:** 04.12.2026  Aktualisiert 15.Dezember 2026
**Umfang:** lesende Bestandsaufnahme; Lokale Bereinigung alle älteren Quell und Deployments wie CV -Quellen, Static-Site Ordner source/source-archive.zip und alles weiter das der älteren Fassungen zugeordnet werden kann .
, keine Wiederherstellung gelöschter Arbeitsdateien und keine Remote-Änderung, 
## 1. Repository-Ist-Zustand

- Branch: `main`; `HEAD` und `origin/main` zeigen lokal auf `e881bebe4683ae9bef7d3848bfeaff7f763ea721` (`update baseline documentation`).
- Der GitHub-Standardbranch `main` zeigt ebenfalls auf diesen Commit. Der Abgleich der jüngsten GitHub-Commits bestätigt denselben Stand. Es gibt damit keinen bekannten Commit-Versatz zwischen lokalem Branch und Remote.
- Remote: `origin` → `https://github.com/derFiSiker/soc-analyst-portfolio.git`.
- Arbeitsverzeichnis: zahlreiche lokale Änderungen, Löschungen und neue Dateien (unter anderem in `docs/`, `evidence/`, `scripts/`, `source/client/`, `source/ionos-static/` und `templates/`). Diese gehören nicht zum Remote-Commit und wurden unangetastet gelassen. Die vollständige aktuelle Liste liefert `git status --short --branch`.
- `cv-source/ATS/` und `cv-source/Portfolio/` sind im Arbeitsverzeichnis als gelöscht markiert, aber im aktuellen Commit weiterhin vorhanden. Sie wurden ausschließlich über `git show HEAD:<Pfad>` lesend eingesehen; keine Datei wurde wiederhergestellt.
- `source/node_modules/` und `source/dist/` sind vorhanden und durch `source/.gitignore` ignoriert. Sie sind keine getrackten Repository-Dateien. Die Lockdatei `source/pnpm-lock.yaml` und `source/package.json` sind getrackt.

## 2. Struktur und Funktion der Website-Verzeichnisse

| Pfad | Einordnung | Befund |
|---|---|---|
| `source/client/`, `source/server/`, `source/shared/` | Quellcode | React/Vite-Client, Express-Server und gemeinsame Konstanten. |
| `source/deployment-assets/` | Build-Eingaben | Bilder und zwei CV-PDFs, die das statische Build-Skript kopiert. |
| `source/dist/` | generierter, ignorierter Build | Vite-Ausgabe; lokal vorhanden, nicht getrackt. |
| `source/ionos-static/` | generierte Hosting-Ausgabe | Das Build-Skript erzeugt diesen Ordner; der Build-Workflow lädt genau diesen Pfad zu IONOS hoch. Der Arbeitsordner enthält aktuell lokale Änderungen und neue Dateien. |
| `source/static-site/` | ältere/alternative statische Ausgabe | Getrackte statische HTML-/Asset-Kopie; nicht der Zielpfad des aktuellen IONOS-Build-Workflows. Enthält außerdem ein zusätzliches älteres `Marco_Luetkemuller_CV.pdf`. |
| `static-site/` im Repository-Hauptverzeichnis | ältere/alternative statische Ausgabe | Ebenfalls getrackte statische Website-Kopie. Nicht als Ausgabepfad des aktuellen Build-Workflows konfiguriert. |
| `source/source-archive.zip` | Archiv | Getracktes ZIP mit einer älteren Quell-/Deployment-Fassung; die Dateiliste enthält unter anderem `source/deployment-assets/Marco_Luetkemuller_CV.pdf`. Nicht Teil des aktiven Build-Schritts; das archivierte CV-PDF ist noch inhaltlich auszuwerten. |
| `docs/`, `evidence/`, `templates/`, `scripts/` | Dokumentation, Evidenz, Vorlagen und Hilfsskripte | Inhaltliche Projektunterlagen; nicht automatisch Website-Quellcode. |
| `reference/` | lokal vorhandener Ordner | Zum Prüfzeitpunkt keine Dateien gelistet; `GITHUB_UPLOAD.md` verweist auf eine dort nicht vorhandene Datei. |

Die statischen Verzeichnisse sind nicht pauschal als identische Dubletten zu behandeln: Der Workflow nutzt ausschließlich `source/ionos-static` als erzeugtes Upload-Artefakt, während die beiden getrackten `static-site`-Bäume eigenständige ältere Ausgaben darstellen. Mehrere PDF- und Bilddateien sind bytegleiche Deployment-Kopien, aber die abweichenden alten Artefakte und lokalen Änderungen erfordern nicht vor jeder Löschung einen gesonderten Abgleich.

## 3. Workflows, Build und Hosting

- `.github/workflows/soc-analyst-portfolio-orchestration.yaml`: reagiert auf Push nach `main` und manuellen Start; fragt IONOS-Projektstatus ab, ruft den Build-Workflow auf und stößt anschließend den IONOS-Deploy an.
- `.github/workflows/soc-analyst-portfolio-build.yaml`: richtet Node 22 ein, arbeitet in `source/`, installiert pnpm und Abhängigkeiten aus der Lockdatei, führt `pnpm build:ionos` aus und lädt `source/ionos-static` als IONOS-Artefakt hoch.
- `.github/workflows/deploy-to-ionos.yaml`: IONOS-generierter manueller Deploy-Workflow; lädt ein gespeichertes Artefakt, rendert Deployment-Variablen und deployt auf IONOS. Er ist auf `main` beschränkt.
- `source/package.json`: `build` führt `vite build` plus Server-Bundle aus; `build:ionos` ergänzt `scripts/build-ionos-static.mjs`; `check` ist ein TypeScript-Check. `pnpm-lock.yaml` fixiert den Dependency-Baum.
- `source/scripts/build-ionos-static.mjs`: kopiert `dist/public` nach `ionos-static`, entfernt Manus-Debug-Dateien, kopiert benötigte Bilder und Portfolio-/ATS-CV aus `deployment-assets`, schreibt Asset-Pfade um und erzeugt physische Case-Study- sowie Rechtsseiten. Das Skript löscht beim Lauf den bisherigen Zielordner `source/ionos-static` rekursiv und baut ihn neu. Wegen der vorhandenen uncommitteten Änderungen dort darf es nicht ohne Sicherung/Rückfallplan ausgeführt werden.
- Hosting benötigt für die statische Ausgabe den Inhalt von `source/ionos-static` (insbesondere `index.html`, `assets/`, Case-Study-Seiten, Rechtsseiten, `robots.txt`, `sitemap.xml` und `.htaccess`). Die Quellen und Build-Abhängigkeiten werden für einen Neubau benötigt, nicht für den Webroot selbst.
- `source/IONOS_STATIC_DEPLOY.md` und `source/IONOS_UPLOAD_README.md` beschreiben teils unterschiedliche bzw. ältere Pfade (`static-site` gegenüber `ionos-static`). `GITHUB_UPLOAD.md` enthält zudem alte Referenzpfade und generische Push-Anweisungen. Diese Dokumentation ist vor einer Bereinigung zu aktualisieren, aber wurde in dieser Prüfung nicht geändert.
- `.gitignore` ignoriert Secrets, Rohlogs und lokale Editor-/Systemartefakte. Die Quell-`.gitignore` ignoriert Abhängigkeiten und Build-Ausgaben.

Bei der ersten Bestandsaufnahme wurden keine Builds oder Tests ausgeführt. Ein späterer isolierter Vite-Client-Build meldete zunächst die nicht auflösbare mobile Hero-Referenz `/manus-storage/marco-soc-hero_1f94ac55.jpg`. Die aktive CSS-Verwendung wurde auf das vorhandene lokale `marco-soc-hero.jpg` umgestellt und die veraltete Hero-Zuordnung aus dem Exportskript entfernt. Der anschließende isolierte Build lief am 04.12.2026 erfolgreich und ohne diese Warnung; sein temporärer Output wurde nach Übernahme der Bundles entfernt. Kein TypeScript-Check, Deployment oder Remote-Schreibvorgang wurde ausgeführt.

## 4. CV- und Bewerbungsquellen

Eine Suche über Repository-Dateien (einschließlich Unterverzeichnissen, versteckter Dateien und CV-/Dokument-Erweiterungen) fand keine DOC/DOCX/ODT- oder zusätzlichen Bewerbungsdokumente. Folgende CV-Quellen sind auffindbar:

| Pfad | Typ/Stand | Informationswert und Einschränkung |
|---|---|---|
| `cv-source/ATS/main.typ` (im Commit `HEAD`; im Arbeitsverzeichnis als gelöscht markiert) | editierbare Typst-Quelle des ATS-CV | Berufsstationen, Ausbildung, Profile, Skills und Projekte; neueste strukturierte Quelle im aktuellen Git-Stand. Kein sichtbares Erstellungsdatum im Dokument. |
| `cv-source/Portfolio/main.typ` (im Commit `HEAD`; im Arbeitsverzeichnis als gelöscht markiert) | editierbare Typst-Quelle des Portfolio-CV | Ähnliche Faktenbasis mit anderer Gewichtung und zusätzlichen Fallakten-/Lernbeschreibungen. Kein sichtbares Erstellungsdatum. |
| `cv-source/ATS/Marco_Luetkemuller_ATS_CV.pdf` und `cv-source/Portfolio/Marco_Luetkemuller_Portfolio_CV.pdf` (beide in `HEAD`) | gerenderte PDFs | Zu den Typst-Quellen gehörende Ausgaben; die beigefügten Verify-JSON-Dateien melden jeweils bestandenes PDF-/Text-/Ein-Seiten-/Font-Checkprofil. Das belegt technische PDF-Prüfungen, nicht die Wahrheit der CV-Angaben. |
| `cv-source/ATS/main.pdf` (in `HEAD`) | weitere PDF-Ausgabe | Vorhanden, aber im geprüften Stand kein separates Quelldokument dazu. Inhaltliche Eigenständigkeit gegenüber dem ATS-PDF ist nicht belegt. |
| `static-site/assets/Marco_Luetkemuller_CV.pdf` und `source/static-site/assets/Marco_Luetkemuller_CV.pdf` | ältere/alternative PDF-Ausgaben | Abweichende Datei (3.038 Bytes; nicht bytegleich mit den anderen PDF-Kopien). Das Extraktionsprogramm ist in dieser Umgebung nicht verfügbar; Inhalt und Aktualität konnten deshalb noch nicht verlässlich ausgewertet werden. |
| `source/deployment-assets/`, `source/ionos-static/assets/`, `source/client/public/assets/`, `source/static-site/assets/`, `static-site/assets/` | veröffentlichte/Deployment-Kopien | Portfolio-PDFs und ATS-PDFs sind in diesen Ordnern mehrfach bytegleich kopiert (gleiche SHA-256-Werte je Variante), also keine unabhängigen Quellen. |
| `source/source-archive.zip` → `source/deployment-assets/Marco_Luetkemuller_CV.pdf` | archivierte ältere CV-PDF | Existenz durch Archiv-Dateiliste bestätigt. Inhalt, Datum und Verhältnis zur 3.038-Byte-PDF-Kopie in `source/static-site/assets/` noch nicht zuverlässig ausgelesen. |
| `source/client/src/content/portfolioContent.ts` (aktuelle Arbeitskopie) | Website-Texte, teils uncommittete Änderungen | Wiederholt die Berufsstationen und ergänzt unter anderem M365-/Hybrid-Migrationen und Tenant-Administration. Diese Aussagen sind nicht durch die Typst-CV-Quellen belegt und bedürfen Bestätigung bzw. einer Primärquelle. |

### Konsolidierte Fakten 

- Name: Marco Lütkemüller; Wohnortangabe: Duisburg, NRW; Kontakt-/Profilangaben stehen in den CV-Quellen und hier nachfolgend,
(MARCO LÜTKEMÜLLER, Straßburgerstr.55, 47137 Duisburg, Mobil-Nr.:0176-432-90-642 oder international +49 176-432-90-642
E-Mail:marco@derfisiker.de, Linkedin:https://www.linkedin.com/in/marco-l%C3%BCtkem%C3%BCller-53b0063ab/ , Github:https://github.com/derFiSiker/soc-analyst-portfolio.git)
- SOXSIS GmbH / IT-Dienstleister, Moers: Netzwerk-/Systemadministration, datiert mit 09/2024–04/2025; Windows Server, Active Directory/GPO,VMware, m365 Support mit Ticket-Service Level 1 und Dokumentation,Router,Switches,Access-Points anhand von LANCOM-Geräten.
- Menerga GmbH / Klimatechnik, Mülheim a.d.Ruhr: Elektroniker / IT-Infrastruktur, datiert mit 08/2018-03/2023; Kupfer-/LWL-Verkabelung, technische Dokumentation, USV, Hardware- und Fehlerdiagnose.
- Umschulung Fachinformatiker für Systemintegration bei cimdata Bildungsakademie GmbH in Duisburg, datiert mit 09/2023–01/2026; IHK-Prüfung laut CV im Januar 2026 mit der Note 3 bestanden.
- Ausbildung zum Elektroinstallateur bei Elektroinstallation-Kalitzky, 2000–2003; IHK-Prüfung im Juni 2003.
- CV nennt TryHackMe, Pre-SOC und SOC101 als abgeschlossen sowie CompTIA Network+ als in Vorbereitung. 
- Purple-Team-/SOC-Homelab und Wazuh-/Windows-/AD-Projektbeschreibungen sind als persönliche Projekte gerahmt. 

### Unklar, nicht ausreichend belegt oder widersprüchlich: Aktualisierte Fassung 15.Dezember 2026

- Zeitraum der SOXSIS-Tätigkeit (2024–2025) überschneidet sich mit der Umschulung (2023–2026). Beschäftigungsform, 
- Klarstellung SOXSIS-Tätigkeit Betriebliches Pflicht Praktikum während der Umschulung dauer 6 Monate, die genauen Anfangs-/Endmonate sind September 2024 bis April 2025. (Keine relevanz für den Lebenslauf: Im Mai 2025 ist die reguläre Abschlußprüfung AP2 geplant gewesen aus Attestiertem Krankheitsgrund musste der Prüfungstermin leider auf den nächstmöglichen Zeitpunkt verschoben werden das war schriftlich am 17.November 2025 und die mündliche Abschlussprüfung Präsentation des Betrieblichen Abschlußprojekts mit der bekanntgabe des Prüfungsergebnisses war am 13 Januar 2026).
- Genaues Beschäftigungsdatum, offizieller Jobtitel und Arbeitgeber-Schreibweise beider Stationen sollten bestätigt werden.(Betriebselektroniker, Menerga GmbH, Mülheim a.d.Ruhr, / Ausbildung Elektroinstallateur, Elektroinstallation-Kalitzky, Mülheim a.d.Ruhr, beide Beschäftigungszeiträume stimmen.)
- M365-/Exchange-Online-/Entra-ID-Administration, M365-/Hybrid-Migrationen und Tenant-Administration erscheinen in der aktuellen Website-Arbeitskopie, nicht aber in den CV-Quellen. Tätigkeiten, eigener Anteil, Arbeitgeber/Projekt und Zeitraum sind offen.
- Die alte abweichende CV-PDF-Datei und CV-Material im ZIP-Archiv wurden noch nicht textuell ausgewertet; die Quelleninventur ist deshalb vorläufig - nicht mehr erforderlich(Geklärt).
- Aktueller Status von TryHackMe-Kursen Lernpfad SOC-Level 1 58 % und CompTIA Network+ Prüfungstermin: Januar 2027.

Die Konsolidierte Fakten und Unklar,nicht ausreichend belegt oder widersprüchlich: Aktualisierte Fassung 15 Dezember 2026 enthalten jetzt alle nötigen infos

## 5. Bereinigungsrisiken und Empfehlungen

1. **Die Dateien können gelöscht oder verschoben werden wenn,** es einen durchgeführten Bereinigungsschritt gibt nachdem ältere PDFs und Referenzmaterialen im Backup der aktuell geänderten Version angelegt wurden.
2. Vor Arbeiten am generierten `source/ionos-static` einen externen Sicherungspunkt oder mindestens ein überprüftes Backup der aktuell geänderten Dateien und Evidenzen anlegen. Das Build-Skript ersetzt diesen Ordner vollständig.
3. Vor einer Entscheidung über die zwei `static-site`-Bäume deren komplette Hash-/Inhaltsdifferenzen, Deployment-Zweck und Referenzen in Website/Hosting-Einstellungen prüfen. Die aktuelle Workflow-Konfiguration allein beweist nicht, dass ältere Upload-Kopien entbehrlich sind. Doch tut es (Geklärt)
4. `source/source-archive.zip`, ältere PDFs und nicht ausgegebene Referenzmaterialien zuerst inventarisieren. Archive und CV-Ausgaben nicht aufgrund des Dateinamens löschen. Prüfen ob überhaupt erforderlich. 
5. Die Hinweise in `GITHUB_UPLOAD.md` und den IONOS-Anleitungen an den aktuellen Pfad `source/` → `source/ionos-static` angleichen, sobald die Zielstruktur festgelegt wurde.


## 6. Offene Klärung vor dem neuen CV

Für die belastbare Erstellung werden benötigt:

1. Bestätigung/Korrektur der exakten Beschäftigungszeiträume, Beschäftigungsform und offiziellen Titel bei SOXSIS und Menerga. 
Ja in dem teil Konsolidierte Fakten und dem teil Unklar,nicht ausreichend belegt Aktualisierte Fassung enthalten jetzt alle nötigen infos. (Geklärt)
2. Korrekte Daten der cimdata-Umschulung und des tatsächlichen Abschlusses im Verhältnis zur Prüfung im Januar 2026. 
Ja der cimdata Name wurde bereinigt und restliche angaben hinzugefügt. (Geklärt)
3. Ob M365-/Exchange-/Entra-/IMAP-Migration-Google->M365 Hybrid-Migrationen tatsächlich durchgeführt wurden: bei welcher Station/Projekt, wann und welcher konkrete Eigenanteil. 
Ja das Projekt mit dem Titel "Roadmap zur Digitalisierung" ist pflicht gewesen zum bestehen der AP2 mit einer zeitvorgabe von 40Std, durchgeführt von mir alleine. Das Projekt fand statt während des Betrieblichen Praktikums und wurde begleitet durch die SOXSIS GmbH. (Geklärt)
4. Aktueller Status von Pre-SOC, SOC101 und Network+ sowie weitere relevante Zertifikate oder Weiterbildungen. (Geklärt)
5. Ob die vorhandenen Kontaktangaben noch verwendet werden sollen. (Geklärt)
6. Entfernen des Inhalts der älteren abweichenden PDF bzw. einer auslesbaren Quelldatei; optional weitere CV-/Arbeitszeugnis-/Zertifikatsquellen.

Bis diese Punkte geklärt sind, wird kein endgültiger Lebenslauf und keine neue PDF-Fassung erstellt. (Geklärt)
