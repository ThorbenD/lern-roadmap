# Beitragsrichtlinien

Vielen Dank für Ihr Interesse, zu diesem Repository beizutragen! Diese Anleitung erklärt, wie Beiträge eingereicht, bewertet und integriert werden.

---

## Inhaltsverzeichnis

1. [Verhaltenskodex](#1-verhaltenskodex)
2. [Wie kann ich beitragen?](#2-wie-kann-ich-beitragen)
3. [Dokument-Standards](#3-dokument-standards)
4. [Fachliche Qualitätsanforderungen](#4-fachliche-qualitätsanforderungen)
5. [Git-Workflow](#5-git-workflow)
6. [Review-Prozess](#6-review-prozess)
7. [Regulatorische Aktualität](#7-regulatorische-aktualität)

---

## 1. Verhaltenskodex

Alle Beitragenden verpflichten sich zu einem respektvollen, sachlichen und konstruktiven Umgang. Fachliche Diskussionen sind willkommen; persönliche Angriffe und nicht themenbezogene Kommentare werden entfernt.

---

## 2. Wie kann ich beitragen?

### Fehlermeldungen und Verbesserungsvorschläge

- **Fachliche Fehler:** Erstellen Sie ein Issue mit dem Label `bug` und beschreiben Sie den Fehler, die korrekte Darstellung und die Quelle.
- **Veraltete Informationen:** Erstellen Sie ein Issue mit dem Label `outdated` und nennen Sie die aktuelle Rechtsgrundlage oder Quelle.
- **Fehlende Themen:** Erstellen Sie ein Issue mit dem Label `enhancement` und begründen Sie den Mehrwert.

### Direkte Beiträge (Pull Requests)

1. Repository forken
2. Feature-Branch erstellen: `git checkout -b feature/thema-name` oder `fix/kurze-beschreibung`
3. Änderungen vornehmen
4. Commit-Nachricht schreiben (siehe [Git-Workflow](#5-git-workflow))
5. Pull Request erstellen

### Was wird besonders begrüßt

- Aktualisierungen nach regulatorischen Änderungen (mit Quellenangabe)
- Neue Mermaid-Diagramme zur Visualisierung von Prozessen
- Zusätzliche Verständnisfragen
- Korrekturen fachlicher Ungenauigkeiten
- Ergänzung neuer Quellen mit Bewertung

---

## 3. Dokument-Standards

### Dateinamen

- **Englisch, lowercase, kebab-case**
- Korrekt: `clearing-vs-settlement.md`
- Falsch: `Clearing vs Settlement.md`, `ClearingVsSettlement.md`

### Pflicht-Frontmatter

Jedes Themen-Dokument muss mit dem folgenden YAML-Frontmatter beginnen:

```yaml
---
title: "[Thema]"
stufe: [1–7]
kategorie: "[Kategorie]"
status: "draft" | "review" | "final"
letzte_pruefung: "YYYY-MM-DD"
quellen:
  - "[Quelle 1]"
  - "[Quelle 2]"
verwandte_themen:
  - "[relativer Link]"
---
```

### Pflicht-Abschnitte

Jedes Dokument muss folgende Abschnitte enthalten:

| Abschnitt | Mindestanforderung |
|---|---|
| Lernziel | 2–4 messbare Lernziele |
| Einordnung | 2–3 Sätze Kontext |
| Inhalt | ≥ 500 Wörter, strukturiert mit Unterabschnitten |
| Häufige Missverständnisse | Mindestens 3 Punkte |
| Querverweise | Voraussetzung, Vertiefung, Verwandte Themen |
| Quellen & Weiterführendes | Tabelle mit Typ und Bewertung |
| Verständnisfragen | Mindestens 3 Fragen |

### Diagramme

- Prozessthemen: Mermaid-Diagramm ist **Pflicht**
- Diagramme müssen syntaktisch korrekt sein (mit Mermaid Live Editor testen: https://mermaid.live)
- Bevorzugte Diagrammtypen: `sequenceDiagram`, `flowchart`, `graph`

### Sprache

- **Inhalt:** Deutsch
- **Dateinamen:** Englisch
- **Frontmatter-Schlüssel:** Englisch
- **Fachbegriffe:** Deutsche Entsprechung mit englischer Abkürzung in Klammern, z.B. "Echtzeit-Brutto-Settlement (RTGS)"

---

## 4. Fachliche Qualitätsanforderungen

### Quellenstandards

- **Primärquellen bevorzugen:** Regulierungstexte, offizielle Zentralbank-Publikationen, EPC Rulebooks, BIS-Berichte
- **Keine Wikipedia als Hauptquelle** — nur als Einstieg
- **URLs müssen zum Zeitpunkt des Commits erreichbar sein**
- **Bewertungsskala** (in der Quellen-Tabelle):
  - ⭐⭐⭐⭐⭐ = Primärquelle, regulatorisch bindend
  - ⭐⭐⭐⭐ = Autoritative Sekundärquelle
  - ⭐⭐⭐ = Zuverlässige Fachquelle
  - ⭐⭐ = Ergänzungsquelle
  - ⭐ = Nur als Einstieg

### Fachliche Korrektheit

- Jede Aussage muss mit einer Quelle belegbar sein
- Regulatorische Angaben müssen aktuell sein (Stand: `letzte_pruefung` im Frontmatter)
- Zahlen (Beträge, Fristen, Prozentsätze) müssen aus offiziellen Quellen stammen
- Historische und aktuelle Sachverhalte klar trennen

### Terminologie

- Fachbegriffe gemäß `agent-memory/03_terminology.md` verwenden
- Neue Fachbegriffe in `agent-memory/03_terminology.md` ergänzen

---

## 5. Git-Workflow

### Branch-Naming

```
feature/neues-thema-name       # Neues Dokument
fix/thema-name-korrrektur      # Fachliche Korrektur
update/thema-name-regulierung  # Regulatorische Aktualisierung
docs/meta-datei                # Änderungen an Meta-Dateien (README, CONTRIBUTING etc.)
```

### Commit-Nachrichten

Format: `<typ>(<scope>): <kurzbeschreibung>`

Typen:
- `feat`: Neues Dokument
- `fix`: Fachliche Korrektur
- `update`: Aktualisierung bestehender Inhalte
- `docs`: Änderungen an Meta-Dateien
- `style`: Formatierungsänderungen (kein inhaltlicher Unterschied)

Beispiele:
```
feat(stufe-1): add clearing-vs-settlement.md
fix(stufe-3): update TARGET2-Salden Bundesbank-Stand 2025
update(stufe-5): aktualisiere DORA-Meldepflichten nach EBA-Klarstellung
docs(contributing): ergänze Commit-Konventionen
```

### Commit-Größe

- Ein Commit = eine inhaltliche Änderung
- Mehrere unabhängige Korrekturen = mehrere Commits
- Bitte keine Massencommits mit gemischten Änderungen

---

## 6. Review-Prozess

### Kriterien für die Aufnahme eines Pull Requests

- [ ] Frontmatter vollständig und korrekt
- [ ] Alle Pflicht-Abschnitte vorhanden
- [ ] Inhalt ≥ 500 Wörter
- [ ] Mindestens 3 Verständnisfragen
- [ ] Quellen angegeben und erreichbar
- [ ] Mermaid-Diagramm syntaktisch korrekt (falls zutreffend)
- [ ] Sprache: Deutsch, fachlich korrekt, keine Tippfehler
- [ ] Interne Links überprüft (keine toten Links)
- [ ] `agent-memory/05_progress.md` aktualisiert

### Review-Zeitplan

- Pull Requests werden innerhalb von 5 Werktagen gesichtet
- Fachliche Reviews können länger dauern

---

## 7. Regulatorische Aktualität

### Review-Verantwortlichkeiten

| Bereich | Empfohlene Review-Frequenz |
|---|---|
| EU-Regulierung (PSD3, MiCA etc.) | Quartalsweise |
| SEPA Rulebooks | Nach jeder EPC-Veröffentlichung (November) |
| TARGET2/T2 | Bei signifikanten EZB-Updates |
| FATF-Listen (Greylist) | Bei jeder FATF-Plenarsitzung (~dreimal jährlich) |
| Sanktionslisten | Kontinuierlich (OFAC täglich; EU-Liste wöchentlich) |

### Wie veraltete Inhalte melden?

1. Issue erstellen mit Label `outdated`
2. Angabe: welche Aussage veraltet ist, seit wann und welche Quelle die aktuelle Version beschreibt
3. Optional: direkt ein Pull Request mit Korrektur erstellen

### Datum im Frontmatter

Bei jeder inhaltlichen Änderung muss `letzte_pruefung` im Frontmatter auf das aktuelle Datum gesetzt werden.

---

## Fragen?

Bei Unklarheiten oder Fragen können Sie gerne ein Issue mit dem Label `question` erstellen.
