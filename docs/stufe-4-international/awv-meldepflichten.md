---
title: "AWV-Meldepflichten im Zahlungsverkehr"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Außenwirtschaftsverordnung (AWV) — insbes. §§ 67–75"
  - "Bundesbank: AWV-Meldepflichten für den Zahlungsverkehr"
verwandte_themen:
  - "sanktionspruefung-azv.md"
  - "../stufe-5-compliance/aml-grundlagen.md"
  - "swift-mt-nachrichten.md"
---

# AWV-Meldepflichten im Zahlungsverkehr

## Lernziel

> - Zweck, Schwellenwert (12.500 EUR) und Z-Meldungsarten (Z1, Z4, Z5) der AWV kennen.
> - AWV klar von GwG/AML abgrenzen — zwei getrennte Regime.

## Einordnung

AWV-Meldepflichten sind ein spezifisch deutsches Thema, praxisrelevant für jeden im deutschen Zahlungsverkehr. Zahlungen ab 12.500 EUR ins/aus dem Ausland lösen Meldepflichten aus — **Zweck: Zahlungsbilanz-Statistik, nicht AML**.

## Inhalt

### Rechtliche Grundlage

**AWV §§ 67–75:** Meldepflichten für grenzüberschreitende Zahlungsströme. Die Bundesbank sammelt AWV-Meldungen zur Erstellung der **deutschen Zahlungsbilanz** (Basis für EZB-Statistiken und BIP-Berechnungen).

### Z-Meldungsarten

| Z-Typ | Richtung | Meldepflichtiger | Frist |
|---|---|---|---|
| **Z1** | Eingehend aus Ausland (≥ 12.500 EUR) | Deutsche empfangende Bank | 7 Arbeitstage |
| **Z4** | Ausgehend ins Ausland (≥ 12.500 EUR) | Deutsche sendende Bank | 7 Arbeitstage |
| **Z5** | Wertpapiergeschäfte mit Ausland | Bank / Unternehmen | monatlich |

Bank fordert vom Kunden den **AWV-Grundgeschäftscode** (dreistellig) — Pflichtfeld in modernen Kernbankensystemen für Auslandsüberweisungen ≥ 12.500 EUR.

### AWV-Grundgeschäftscodes (Auswahl)

| Codebereich | Kategorie |
|---|---|
| 1xx | Waren-Ex-/Import |
| 2xx | Dienstleistungen (Transport, Touristik) |
| 4xx | Kapitalerträge (Zinsen, Dividenden) |
| 5xx | Laufende Übertragungen / Remittances |
| 6xx | Direktinvestitionen |
| 9xx | Kredite und sonstiger Kapitalverkehr |

### Abgrenzung: AWV vs. GwG vs. Sanktionen

| Regime | Zweck | Schwellenwert | Meldestelle |
|---|---|---|---|
| **AWV** | Statistik / Zahlungsbilanz | 12.500 EUR | Bundesbank |
| **GwG (AML)** | Geldwäschebekämpfung | 15.000 EUR (Bar) | FIU |
| **Sanktionsrecht** | Terrorismus / Sanktionen | Kein Schwellenwert | BaFin / BAFA |

**Meldung über ExtraWeb** (Bundesbank-Portal) oder XML-Datei-Upload.

**Bußgeld bei Verstößen:** bis 30.000 EUR pro Verstoß (§ 81 AWG).

## Ablauf / Prozess

```mermaid
graph TD
    A[Auslandsüberweisung ≥ 12.500 EUR] --> B{Gebietsansässiger<br/>als Auftraggeber?}
    B -- Ja --> C[Z4-Meldung erforderlich]
    B -- Nein --> D[Keine AWV-Pflicht]

    C --> E[Bank fordert AWV-Code vom Kunden]
    E --> F{AWV-Code erhalten?}
    F -- Ja --> G[Meldung über ExtraWeb<br/>innerhalb 7 Arbeitstage]
    F -- Nein --> H[Zahlung ausführbar;<br/>Meldepflicht bleibt bestehen]

    G --> I[Bundesbank verarbeitet<br/>für Zahlungsbilanzstatistik]

    J[Eingehende Zahlung ≥ 12.500 EUR] --> K{Von Gebietsfremdem?}
    K -- Ja --> L[Z1-Meldung erforderlich]
    K -- Nein --> D
    L --> G
```

## Häufige Missverständnisse

**„AWV-Meldungen dienen der Geldwäschebekämpfung."** AWV-Meldungen sind reine Zahlungsbilanz-Statistik für die Bundesbank — kein Zusammenhang mit AML/GwG-Meldungen an die FIU.

**„Der Kunde muss selbst bei der Bundesbank melden."** Für Bankkonten-basierte Zahlungen meldet die Bank stellvertretend. Der Kunde liefert nur den AWV-Code. Direktmeldepflicht gilt nur für bestimmte Direktinvestitionen und ausländische Konten.

## Querverweise

- Voraussetzung: [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md)
- Vertiefung: [Sanktionsprüfung](sanktionspruefung-azv.md)
- Verwandte Themen: [AML-Grundlagen](../stufe-5-compliance/aml-grundlagen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Bundesbank: AWV-Meldepflichten](https://www.bundesbank.de/de/aufgaben/statistiken/aussenwirtschaft/meldewesen-aussenwirtschaft/zahlungsmeldungen) | Offizielle Anleitung | ⭐⭐⭐⭐⭐ |
| [AWV — Außenwirtschaftsverordnung](https://www.gesetze-im-internet.de/awv_2013/) | Gesetzestext | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Zweck von AWV-Meldungen, und an welche Behörde werden sie gemeldet?
2. Welche Z-Meldungsart gilt für ausgehende Auslandsüberweisungen ab 12.500 EUR?
3. Was unterscheidet AWV-Meldepflichten von GwG-Verdachtsmeldungen?
