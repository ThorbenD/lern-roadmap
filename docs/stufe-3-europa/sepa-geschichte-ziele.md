---
title: "SEPA — Geschichte und Ziele"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EU-Kommission: SEPA Geschichte und Entwicklung"
  - "EPC: 15 Jahre SEPA (2023)"
  - "EU 260/2012 — SEPA-Verordnung"
verwandte_themen:
  - "sepa-rulebooks.md"
  - "sepa-verordnung.md"
  - "../stufe-2-inland/ueberweisung-dauerauftrag.md"
---

# SEPA — Geschichte und Ziele

## Lernziel

> - Entstehung des SEPA-Projekts und seinen politischen Hintergrund erklären.
> - Den geographischen SEPA-Raum (36 Länder) korrekt definieren.
> - Ziele von SEPA bewerten und Grenzen der Harmonisierung benennen.

## Einordnung

SEPA (Single Euro Payments Area) ist das größte Harmonisierungsprojekt im europäischen Zahlungsverkehr. Es ersetzte fragmentierte nationale Zahlungsverfahren durch einheitliche Standards und vereinfachte den europäischen Binnenmarkt erheblich.

## Inhalt

### Politischer Anstoß

**Problem vor SEPA:** Grenzüberschreitende EUR-Zahlungen waren teurer als nationale; jedes Land hatte eigene Formate (DTAUS in DE, CFONB in FR); keine einheitliche Kontoidentifikation.

**EU-VO 2560/2001:** Banken mussten für grenzüberschreitende EUR-Überweisungen die gleichen Gebühren nehmen wie für nationale → wirtschaftlicher Schock → Banken gründeten EPC (2002) zur privatrechtlichen Harmonisierung.

### Zeitlinie

```mermaid
gantt
    title SEPA-Entwicklung
    dateFormat YYYY
    axisFormat %Y

    section Gründung
    EPC gegründet           :done, 2002, 1y
    SEPA-Rulebooks          :done, 2004, 1y

    section Start
    PSD1                    :done, 2007, 1y
    SCT (Überweisung)       :done, 2008, 1y
    SDD Core + B2B          :done, 2009, 1y

    section Pflicht
    EU 260/2012 (SEPA-VO)  :done, 2012, 1y
    SEPA-Enddate            :milestone, 2014, 0y

    section Modern
    SCT Inst. (Instant)     :done, 2017, 1y
    SRTP (Request-to-Pay)   :done, 2021, 1y
    Instant Pflicht (EU VO) :done, 2024, 1y
```

### SEPA-Raum: 36 Länder

SEPA umfasst mehr als die Eurozone (20 Länder):
- **EU-27** — alle EU-Mitgliedsstaaten
- **Zusätzlich:** Schweiz (CH), Norwegen (NO), Island (IS), Liechtenstein (LI), Vereinigtes Königreich (GB), Monaco, San Marino, Andorra, Vatikan

Wichtig: SEPA-Länder ohne EUR als Landeswährung wickeln ihre nationalen Zahlungen in eigener Währung ab — SEPA-Standards gelten für grenzüberschreitende EUR-Zahlungen.

### Ziele und Erreichungsgrad

| Ziel | Ergebnis |
|---|---|
| Einheitliche Verfahren (SCT, SDD) | ✅ Vollständig erreicht seit 2014 |
| Gleiches Preisniveau grenzüberschreitend | ✅ Weitgehend erreicht |
| Pan-europäische Kartenzahlung | ❌ Visa/Mastercard dominieren |
| Instant Payments flächendeckend | ⚠️ EU-VO 2024 notwendig (freiwillig unzureichend) |
| Mobile Payments pan-europäisch | ❌ Apple Pay/Google Pay dominieren |

## Häufige Missverständnisse

**„SEPA bedeutet kostenlose Zahlungen."** SEPA harmonisiert Verfahren, nicht Preise. Banken dürfen Gebühren erheben — nur keine höheren für grenzüberschreitende als für nationale EUR-Zahlungen.

**„SEPA umfasst nur die Eurozone."** SEPA hat 36 Länder — darunter Schweiz, UK, Norwegen ohne EUR als Landeswährung.

## Querverweise

- Voraussetzung: [BIC und IBAN](../stufe-1-fundamentals/bic-iban-aufbau.md), [SEPA-Überweisung](../stufe-2-inland/ueberweisung-dauerauftrag.md)
- Vertiefung: [SEPA Rulebooks](sepa-rulebooks.md), [SEPA-Verordnung](sepa-verordnung.md)
- Verwandte Themen: [PSD2 und PSD3](psd2-psd3.md), [Rolle EZB und EBA](rolle-ezb-eba.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU 260/2012 — SEPA-Verordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0260) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [EPC: About SEPA](https://www.europeanpaymentscouncil.eu/about-sepa) | EPC-Website | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welches EU-Gesetz war 2001 der initiale politische Anstoß für SEPA, und wie reagierten die Banken?
2. Welche 36 Länder gehören zum SEPA-Raum? Nennen Sie 5 Länder ohne EUR als Landeswährung.
3. Warum war die EU-Sofortzahlungsverordnung 2024 notwendig, obwohl SCT Inst. seit 2017 existiert?
