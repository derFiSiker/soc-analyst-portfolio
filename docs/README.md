# Dokumentation

Dieses Repository enthält zwei Bereiche: die Portfolio-Website und die Dokumentation des Purple-Team-Heimlabors. Die Website wird aus `source/` gebaut. Die Labordokumentation liegt in `docs/`, die wiederverwendbaren Arbeitsvorlagen in `templates/` und die Baseline-Referenz in `reference/`.

## Dateien

- [`00-golden-baseline-reconciliation.md`](00-golden-baseline-reconciliation.md): Referenzwerte, Abweichungen und Verifikationsbedarf für Room 00.
- [`01-room00-execution.md`](01-room00-execution.md): Runbook für einen Room-00-Durchlauf; kein ausgefülltes Ausführungsprotokoll.
- [`02-evidence-release-lessons.md`](02-evidence-release-lessons.md): Evidenzregeln und noch auszufüllendes Release Gate.
- [`limitations.md`](limitations.md): offene Punkte und Grenzen der dokumentierten Aussagen.
- [`WORKFLOW.md`](WORKFLOW.md): allgemeiner Ablauf für SOC-Use-Cases.

## Aktueller Repository-Aufbau

```text
docs/                 Labordokumentation und Workflow
evidence/             README; derzeit keine Evidenzdateien
reference/            Golden-Baseline-Referenz
templates/            Vorlagen für Fallakte, Scope, Timeline und Evidenz
cv-source/            editierbare Typst-CV-Quellen und finale PDFs
source/               React/Vite-Portfolio, Inhalte und IONOS-Build
static-site/          statischer Website-Stand im Repository-Root
```

Die Ordner `source/ionos-static/` und `static-site/` enthalten Deployment-Ausgaben. Die maßgebliche IONOS-Ausgabe wird aus `source/` mit `pnpm build:ionos` erzeugt und liegt danach in `source/ionos-static/`. Quelldateien und Deployment-Kopien können deshalb denselben Inhalt enthalten.

## Aussagekraft

Dokumentierte Sollwerte und historische Beobachtungen sind keine aktuelle Verifikation. `evidence/` enthält momentan nur eine README-Datei. Deshalb gelten Statusangaben zu laufenden VMs, Agenten, Diensten, Snapshots oder Netzpfaden erst dann als bestätigt, wenn aktuelle Nachweise ergänzt und im Evidenzregister referenziert wurden.
