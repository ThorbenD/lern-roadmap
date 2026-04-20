---
title: "PSD2 und PSD3"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EU 2015/2366 (PSD2)"
  - "EBA: RTS on Strong Customer Authentication (EU 2018/389)"
  - "EU-Kommission: PSR/PSD3 Entwurf (2023)"
verwandte_themen:
  - "sepa-verordnung.md"
  - "../stufe-6-modern/open-banking-apis.md"
  - "../stufe-5-compliance/zag-bafin-lizenztypen.md"
---

# PSD2 und PSD3

## Lernziel

> - Schlüsselelemente von PSD2: SCA (Faktoren + Ausnahmen), XS2A, AISP/PISP/ASPSP erläutern.
> - Geplante Änderungen durch PSD3/PSR einordnen.

## Einordnung

PSD2 (EU 2015/2366, dt. Umsetzung: ZAG 2018) ist die wichtigste EU-Regulierung im Zahlungsverkehr des letzten Jahrzehnts. Sie führte Open Banking ein, machte SCA zur Pflicht und schuf neue Anbieterklassen. PSD3/PSR ist die geplante Weiterentwicklung.

## Inhalt

### SCA — Starke Kundenauthentifizierung

Authentifizierung mit mindestens **zwei** der drei Faktoren:

| Faktor | Beispiele |
|---|---|
| **Wissen** | PIN, Passwort |
| **Besitz** | Smartphone (OTP), Chipkarte, Hardware-Token |
| **Inhärenz** | Fingerabdruck, Gesichtserkennung |

Faktoren müssen **dynamisch verknüpft** sein (OTP enthält Betrag und IBAN → Manipulation erkennbar).

### SCA-Ausnahmen (Exemptions)

| Ausnahme | Schwellenwert |
|---|---|
| Low Value | ≤ 30 EUR (max. 5 Transaktionen oder 100 EUR kumulativ) |
| Transaction Risk Analysis (TRA) | ≤ 100/250/500 EUR bei niedrigen Fraud-Raten |
| Trusted Beneficiary | Kein Limit (Empfänger vom Kunden markiert) |
| Recurring (gleicher Betrag/Empfänger) | Nur erstes Mal SCA |
| Contactless POS | ≤ 50 EUR (max. 5× oder 150 EUR kumulativ) |

Exemptions sind Erlaubnisse, keine Pflichten — konservative Banken wenden immer SCA an.

### Open Banking — XS2A (Access to Account)

Banken müssen Dritten (mit Kundenzustimmung) standardisierte APIs bereitstellen — für Kontoinformationen und Zahlungsauslösung.

### AISP, PISP, ASPSP

| Rolle | Funktion | Lizenz (ZAG) |
|---|---|---|
| **AISP** | Aggregiert Kontoinformationen | AISP-Registration |
| **PISP** | Löst Zahlungen direkt aus | PISP-Zulassung |
| **ASPSP** | Kontoführende Bank (Schnittstellenpflicht) | Vollbanklizenz |

**Haftung (PSD2 Art. 73/74):** ASPSP haftet Kunden bei nicht-autorisierter PISP-Zahlung zunächst; Regress an PISP wenn schuldhaft.

### PSD3/PSR (Geplant, Stand 2026)

1. **Konsolidierung zu PSR** (direkte EU-Verordnung, kein Umsetzungsaufwand)
2. **Open Finance** (FIDA): Ausdehnung auf Versicherungen, Investments
3. **IBAN-Name-Check:** Gesetzliche Pflicht zur Empfänger-Verifizierung
4. **Stärkere Haftung** bei APP-Fraud
5. **E-Geld-Integration** in PSR

Status: Gesetzgebungsverfahren EU-Parlament/Rat noch laufend.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant K as Kunde
    participant PISP as PISP (z.B. SOFORT)
    participant ASPSP as Bank des Kunden
    participant H as Händler

    K->>H: Bezahlen mit SOFORT
    H->>PISP: Zahlungsanforderung 100 EUR
    PISP->>K: Weiterleitung zur Bank
    K->>ASPSP: Login + SCA (PIN + OTP)
    Note over ASPSP: Wissen + Besitz = SCA erfüllt
    ASPSP->>PISP: Konto-Zugang (OAuth 2.0)
    PISP->>ASPSP: Zahlungsauftrag 100 EUR
    ASPSP-->>PISP: Bestätigung
    PISP-->>H: Zahlungsbestätigung
    H->>K: Bestellung bestätigt
```

## Häufige Missverständnisse

**„SCA = immer 2-Faktor-Authentifizierung."** SCA = zwei der drei Faktoren (Wissen, Besitz, Inhärenz). Biometrie = ein Faktor (Inhärenz). SMS-OTP + PIN = zwei Faktoren aus zwei Kategorien = SCA.

**„PSD3 ist bereits in Kraft."** Stand 2026: PSD2 ist geltendes Recht. PSD3/PSR-Gesetzgebungsverfahren läuft noch.

## Querverweise

- Voraussetzung: [ZAG und BaFin-Lizenztypen](../stufe-5-compliance/zag-bafin-lizenztypen.md)
- Vertiefung: [Open Banking APIs](../stufe-6-modern/open-banking-apis.md)
- Verwandte Themen: [SEPA-Verordnung](sepa-verordnung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU 2015/2366 (PSD2)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [EBA RTS on SCA (EU 2018/389)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32018R0389) | EU-Verordnung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was sind die drei Faktoren der SCA, und welche zwei müssen kombiniert werden?
2. Was ist der Unterschied zwischen AISP, PISP und ASPSP?
3. Welche wesentlichen Neuerungen plant PSD3/PSR gegenüber PSD2?
