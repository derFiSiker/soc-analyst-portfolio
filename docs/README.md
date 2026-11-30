# Purple Team Home Lab – SOC Use-Case Workflow v1.0

Arbeitsfähiger Markdown-Baukasten für Planung, Durchführung, Evidenz, Analyse und Veröffentlichung eines SOC-Use-Cases. Ausgelegt auf VS Code, das bestehende GitHub-Repository, GitHub Actions und die bestehende IONOS-Veröffentlichung. Keine zusätzliche Dokumentationsplattform erforderlich.

## Prinzip
**Eine zentrale Fallakte pro Use-Case, ein Evidenzregister, mehrere daraus abgeleitete Ergebnisse.**

Die interne Fallakte ist die Quelle der Wahrheit. Room und LinkedIn werden daraus abgeleitet. Geplantes, tatsächlich ausgeführtes und nachgewiesenes Verhalten bleibt getrennt.

## Dateien
- `WORKFLOW.md` – Arbeitsprozess und Qualitätskontrollen
- `templates/CASE.md` – zentrale Fallakte
- `templates/USE-CASE-SPEC.md` – Planung und Detection-Spezifikation
- `templates/EVIDENCE-REGISTER.md` – Evidenzverwaltung
- `templates/WORKING-NOTES.md` – laufende Notizen
- `templates/TEST-REPORT.md` – tatsächlicher Test und Ergebnis
- `templates/SOC-PLAYBOOK.md` – Analystenablauf / SOP
- `templates/ROOM-PUBLICATION.md` – ausführlicher Website-Room
- `templates/LINKEDIN-PUBLICATION.md` – Kurzveröffentlichung
- `templates/ROOM-00-UPDATE-PLAN.md` – Vorschläge für Room00
- `examples/ROOM-01-START.md` – Startpunkt für die erneute ROOM-01-Durchführung

## Vorgeschlagene Repository-Struktur
```text
repository/
├── docs/
│   ├── workflow/WORKFLOW.md
│   ├── workflow/templates/
│   └── lab-baseline/
├── rooms/
│   ├── room-00-lab-environment/  # bestehenden Room00 gezielt aktualisieren
│   └── room-01-network-discovery/
│       ├── case/
│       ├── evidence/
│       │   ├── screenshots/
│       │   ├── logs/
│       │   ├── command-output/
│       │   └── evidence-register.md
│       ├── notes/
│       └── publish/
└── .github/workflows/            # vorhandene Actions weiterverwenden
```
Das ist eine Zielstruktur, keine Behauptung über die aktuelle Repository-Struktur. Bestehende Build- und URL-Konventionen werden übernommen.

## Statusmodell
`Draft` → `Planned` → `Ready` → `In Progress` → `Technically Tested` → `Analysis Complete` → `Published` → `Closed`. Bei Blockaden `Blocked` verwenden. Ein technisch durchgeführter Test kann eine offene Detection-Frage haben. Ein ausgelöster Alert bedeutet nicht automatisch, dass die beabsichtigte Technik spezifisch erkannt wurde.
