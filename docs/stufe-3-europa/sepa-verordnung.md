---
title: "SEPA-Verordnung und EU-Sofortzahlungsverordnung"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EU 260/2012 — SEPA-Verordnung"
  - "EU 2024/886 — Instant Payments Regulation"
  - "EU-Kommission: FAQ zur Instant Payments Regulation"
verwandte_themen:
  - "sepa-geschichte-ziele.md"
  - "../stufe-2-inland/sepa-instant-credit-transfer.md"
  - "psd2-psd3.md"
---

# SEPA-Verordnung und EU-Sofortzahlungsverordnung

## Lernziel

> - EU 260/2012 (SEPA-Enddate, IBAN-Pflicht) und EU 2024/886 (Instant-Pflicht) unterscheiden.
> - Erreichbarkeitsfristen, Preisgleichheit, neues Sanktionsscreening und IBAN-Name-Check aus EU 2024/886 kennen.

## Einordnung

Zwei direkt anwendbare EU-Verordnungen haben die SEPA-Landschaft geprägt: EU 260/2012 machte SEPA zur Pflicht (2014); EU 2024/886 macht Instant Payments zur Pflicht und reformiert das Sanktionsscreening. Beide gelten ohne Umsetzung in nationales Recht.

## Inhalt

### EU 260/2012 — SEPA-Verordnung (Kernregeln)

```mermaid
flowchart TD
    A[EU 260/2012<br/>in Kraft März 2012] --> B[IBAN-Pflicht<br/>kein BIC mehr nötig ab 2016]
    A --> C[Abschaffung nationaler Instrumente<br/>Frist: Feb. 2014 Verbraucher<br/>Aug. 2014 Unternehmen]
    A --> D[Erreichbarkeitspflicht<br/>SCT + SDD für alle EUR-Konto-Führenden]
    C --> E[DTAUS, DTA-Lastschriften abgelöst<br/>durch SCT / SDD]
```

### EU 2024/886 — Instant Payments Regulation

**Inkraftgetreten:** 8. April 2024

**1. Erreichbarkeitspflicht (Mandatory Reachability)**

| Region | Empfangen + Senden |
|---|---|
| Euro-Länder | 9. Oktober 2025 |
| Nicht-Euro-EU-Länder | 9. Juli 2027 / 9. April 2028 |

**2. Preisgleichheit (No-Surcharge Rule)**
PSPs dürfen für SCT Inst. nicht mehr verlangen als für Standard-SCT. Bisherige Aufpreise (bis 1 EUR/Zahlung) sind verboten.

**3. Sanktionsscreening (Art. 5c) — Systemwechsel**

| Aspekt | Alt (transaktional) | Neu (listen-basiert) |
|---|---|---|
| Zeitpunkt | Pro Transaktion in Echtzeit | Täglich für Gesamtkundenstamm |
| Machbarkeit Instant | Kaum in 10 Sek. möglich | Kein Echtzeit-Screening nötig |
| Neukunden | — | Prüfung bei Kontoeröffnung |

**4. IBAN-Name-Check (Verification of Payee, Art. 5a)**
Banken prüfen IBAN/Empfängername-Übereinstimmung und warnen den Zahler bei Mismatch. Schützt vor APP-Fraud (betrügerische IBAN-Substitution).

### Konsequenzen für Banken

- 24/7/365-Betrieb der Zahlungs-IT
- TIPS- oder RT1-Anbindung
- Tägliches Kunden-Stammdaten-Screening gegen Sanktionslisten
- IBAN-Name-Check-API

## Häufige Missverständnisse

**„EU 260/2012 und EU 2024/886 sind dieselbe Verordnung."** EU 260/2012 = SEPA-Enddate (2014). EU 2024/886 = Instant-Pflicht (2025) und ändert EU 260/2012 zusätzlich.

**„Das neue Sanktionsscreening ist weniger sicher."** Tägliches Kunden-Screening ist regelmäßig und umfassend. Transaktionales Echtzeit-Screening in 10 Sekunden war technisch kaum machbar und fehleranfällig.

## Querverweise

- Voraussetzung: [SEPA Geschichte und Ziele](sepa-geschichte-ziele.md), [SEPA Instant Credit Transfer](../stufe-2-inland/sepa-instant-credit-transfer.md)
- Vertiefung: [Sanktionsprüfung](../stufe-4-international/sanktionspruefung-azv.md), [TIPS](tips-instant-settlement.md)
- Verwandte Themen: [PSD2 und PSD3](psd2-psd3.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU 260/2012 — SEPA-Verordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0260) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [EU 2024/886 — Instant Payments Regulation](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R0886) | EU-Verordnung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was war das zentrale Ziel der EU-SEPA-Verordnung 260/2012?
2. Bis wann müssen Euro-Raum-PSPs nach EU 2024/886 SCT Inst. empfangen und senden können?
3. Warum hat EU 2024/886 das transaktionale Sanktionsscreening durch ein listen-basiertes Kunden-Screening ersetzt?
