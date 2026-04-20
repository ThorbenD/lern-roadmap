---
title: "Valuta und Wertstellung"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "PSD2 Art. 83 (EU 2015/2366): Wertstellung und Verfügbarkeit"
  - "ZAG § 67: Ausführungsfrist"
  - "Deutsche Bundesbank: Zahlungsverkehrsregeln"
verwandte_themen:
  - "konten-buchungslogik.md"
  - "ueberweisung-dauerauftrag.md"
  - "sepa-instant-credit-transfer.md"
---

# Valuta und Wertstellung

## Lernziel

> - Buchungstag, Wertstellung (Valuta) und Verfügbarkeit als drei unterschiedliche Konzepte definieren.
> - PSD2-Anforderungen zur Wertstellung und SEPA-Ausführungsfristen anwenden.
> - Den historischen Float-Missbrauch und die Regulierungsreaktion einordnen.

## Einordnung

Buchungstag, Wertstellung und Valuta werden im Alltag oft undifferenziert verwendet — dabei sind es drei Konzepte mit je eigenen rechtlichen Anforderungen. PSD2 hat den Float-Missbrauch durch Banken weitgehend beendet.

## Inhalt

### Drei Konzepte im Überblick

| Begriff | Definition | Relevanz |
|---|---|---|
| **Buchungstag** | Tag der buchhalterischen Erfassung | Kontoauszug-Datum, noch keine Zinswirkung |
| **Wertstellung (Valuta)** | Datum für Zinsberechnung | Verzinsung von Guthaben/Schulden |
| **Verfügbarkeit** | Ab wann der Betrag für neue Zahlungen nutzbar ist | Praktische Nutzbarkeit |

### Float — historische Praxis (vor PSD2)

Banken nutzten die Differenz zwischen Buchungs- und Wertstellungsdatum:
- Eingehende Überweisung: Buchung Dienstag, Wertstellung Donnerstag → Bank verdient 2 Tage Zinsen
- Ausgehende Überweisung: Wertstellung bereits Montag, Buchung erst Dienstag → doppelte Zinsbelastung des Kunden

### PSD2-Anforderung (Art. 83)

*„Der Wertstellungstag einer Gutschrift ist spätestens der Geschäftstag, an dem der Betrag dem Konto des Zahlungsdienstleisters des Empfängers gutgeschrieben wurde."*

→ Banken dürfen Gutschriften nicht mehr auf Folgetage zurückdatieren.

### SEPA-Ausführungsfristen

| Instrument | Frist | Besonderheit |
|---|---|---|
| SCT (SEPA Credit Transfer) | max. **D+1** Bankarbeitstag | D = Tag der Auftragsannahme |
| SCT Inst. (Instant) | max. **10 Sekunden** | 24/7/365 |
| SDD Core (first/one-off) | Präsentation **D−5** | 5 Bankarbeitstage vor Fälligkeit |
| SDD Core (recurrent) | Präsentation **D−2** | 2 Bankarbeitstage vor Fälligkeit |

## Ablauf / Prozess

```mermaid
gantt
    title Buchungstag → Wertstellung → Verfügbarkeit (SCT-Überweisung)
    dateFormat  YYYY-MM-DD
    axisFormat  %a

    section Sender
    Auftragsannahme (Montag D)     :milestone, m1, 2026-04-20, 0d
    Buchungstag Sender             :active, 2026-04-20, 1d

    section Clearing & Settlement
    STEP2 / TARGET2 Settlement     :crit, 2026-04-21, 1d

    section Empfänger
    Buchungstag Empfänger (D+1)    :active, 2026-04-21, 1d
    Wertstellung Empfänger (PSD2)  :milestone, m2, 2026-04-21, 0d
    Verfügbarkeit                  :milestone, m3, 2026-04-21, 0d
```

## Häufige Missverständnisse

**„D+1 bedeutet, die Zahlung ist morgen da."**
D+1 gilt ab **Auftragsannahme**, nicht ab Eingang. Wer nach dem Buchungsschluss überweist, hat Auftragsannahme erst am nächsten Bankarbeitstag → D+1 ist dann übermorgen.

**„Float ist bei SEPA völlig abgeschafft."**
Für regulierte SEPA-Zahlungen stark eingeschränkt. Bei grenzüberschreitenden Non-SEPA-Zahlungen und bestimmten Instrumenten (z. B. Schecks) besteht Float weiterhin.

## Querverweise

- Voraussetzung: [Konten und Buchungslogik](konten-buchungslogik.md)
- Vertiefung: [SEPA-Überweisung und Dauerauftrag](../stufe-2-inland/ueberweisung-dauerauftrag.md), [SEPA Instant Credit Transfer](../stufe-2-inland/sepa-instant-credit-transfer.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [PSD2 Art. 83 (EU 2015/2366)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [ZAG § 67 — Ausführungsfristen](https://www.gesetze-im-internet.de/zag_2018/__67.html) | Deutsches Recht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen Buchungstag, Wertstellung und Verfügbarkeit?
2. Welche PSD2-Anforderung gilt für die Wertstellung von Gutschriften, und was war die frühere Bankpraxis?
3. Bis wann muss eine SEPA-Überweisung, die am Montag um 12:00 Uhr (vor Buchungsschluss) beauftragt wird, beim Empfänger wertgestellt sein?
