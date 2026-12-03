# Dokumentation

Dieses Repository enthält zwei Bereiche: die Portfolio-Website und die Dokumentation des Purple-Team-Heimlabors. Die Website wird aus `source/` gebaut. Die Labordokumentation liegt in `docs/`, die wiederverwendbaren Arbeitsvorlagen in `templates/` und die Baseline-Referenz in `reference/`.

## Dateien
- [Purple_Team_Homelab_Baseline_v1_0.md](Purple_Team_HomeLab_Golden_Baseline_v2.md): Referenzwerte, Abweichungen und Verifikationsbedarf für Room 00.
- [`01-room00-execution.md`](01-room00-execution.md): Runbook für einen Room-00-Durchlauf; kein ausgefülltes Ausführungsprotokoll.
- [`WORKFLOW.md`](WORKFLOW.md): allgemeiner Ablauf für SOC-Use-Cases.

## Aktueller Repository-Aufbau

```text
docs/                 Labordokumentation und Workflow
evidence/             README; derzeit keine Evidenzdateien
reference/            Baseline-Referenz
templates/            Vorlagen für Fallakte, Scope, Timeline und Evidenz
cv-source/            editierbare Typst-CV-Quellen und finale PDFs
source/               React/Vite-Portfolio, Inhalte und IONOS-Build
static-site/          statischer Website-Stand im Repository-Root
```

Die Ordner `source/ionos-static/` und `static-site/` enthalten Deployment-Ausgaben. Die maßgebliche IONOS-Ausgabe wird aus `source/` mit `pnpm build:ionos` erzeugt und liegt danach in `source/ionos-static/`. Quelldateien und Deployment-Kopien können deshalb denselben Inhalt enthalten.

