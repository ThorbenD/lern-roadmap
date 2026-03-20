# Repository-Architektur

> **Entscheidung:** Reines Markdown-Repository (Details: [`agent-memory/00_decisions.md`](../agent-memory/00_decisions.md))

## Gewähltes Format: Reines Markdown-Repo

**Begründung auf einen Blick:**
- Zero-Dependency: kein Build-Schritt notwendig
- GitHub-native Rendering inkl. Mermaid-Diagramme
- Maximale Kollaborationsfreundlichkeit
- Reversibler Upgrade-Pfad zu MkDocs Material

---

## Verzeichnisstruktur

```
lern-roadmap/
├── README.md                          # Einstiegspunkt, Roadmap-Übersicht
├── CHANGELOG.md                       # Versionshistorie
├── CONTRIBUTING.md                    # Beitragsrichtlinien
│
├── agent-memory/                      # Interne Dokumentation des Build-Prozesses
│   ├── 00_decisions.md                # Architektur-Entscheidungen
│   ├── 01_research_log.md             # Forschungsprotokoll
│   ├── 02_quality_issues.md           # Qualitätsprobleme
│   ├── 03_terminology.md              # Fachvokabular
│   ├── 04_source_registry.md          # Quellenregister
│   └── 05_progress.md                 # Fortschrittsprotokoll
│
├── docs/
│   ├── ARCHITECTURE.md                # Diese Datei
│   ├── stufe-1-fundamentals/          # Grundlagen: Geld, Konten, Systeme
│   ├── stufe-2-inland/                # Inlandszahlungsverkehr: SEPA, Girocard
│   ├── stufe-3-europa/                # Europäischer ZV: TARGET2, PSD2
│   ├── stufe-4-international/         # Internationaler ZV: SWIFT, Korrespondenzbanken
│   ├── stufe-5-compliance/            # Regulierung: AML, KYC, BaFin
│   ├── stufe-6-modern/                # Moderne Technologien: APIs, CBDC, Crypto
│   └── stufe-7-experten/              # Experten-Level: Intraday, Gridlock, Strategie
│
└── assets/
    ├── diagrams/                      # Exportierte Mermaid-Diagramme
    └── images/                        # Screenshots, Grafiken
```

---

## Dokument-Template

Jedes Thema-Dokument folgt diesem strukturierten Template:

```yaml
---
title: "[Thema]"
stufe: [1–7]
kategorie: "[Kategorie]"
status: "draft" | "review" | "final"
letzte_pruefung: "YYYY-MM-DD"
quellen:
  - "[Quelle 1]"
verwandte_themen:
  - "[relativer Link]"
---
```

Gefolgt von standardisierten Abschnitten:
1. Lernziel (messbar)
2. Einordnung (Kontext)
3. Inhalt (≥ 500 Wörter)
4. Ablauf/Prozess (Mermaid-Diagramm bei Prozessthemen)
5. Häufige Missverständnisse (≥ 3)
6. Querverweise
7. Quellen & Weiterführendes
8. Verständnisfragen (≥ 3)

---

## Konventionen

| Aspekt | Konvention |
|---|---|
| Dateinamen | englisch, lowercase, kebab-case |
| Inhaltssprache | Deutsch |
| Frontmatter | YAML |
| Diagramme | Mermaid.js |
| Links | Relativ (nicht absolut) |
| Bilder | `assets/images/` |
| Diagramm-Exporte | `assets/diagrams/` |

---

## Upgrade-Pfad (MkDocs Material)

Falls das Repository zu MkDocs Material migriert wird:

1. `mkdocs.yml` anlegen
2. `docs/`-Struktur bleibt unverändert
3. `nav:`-Sektion in `mkdocs.yml` befüllen
4. `requirements.txt` mit `mkdocs-material` anlegen
5. GitHub Actions Workflow für automatisches Deployment anlegen

Die Markdown-Dateien müssen nicht angepasst werden.
