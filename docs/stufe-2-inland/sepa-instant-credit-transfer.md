---
title: "SEPA Instant Credit Transfer (SCT Inst.)"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EPC SCT Inst. Rulebook v1.1 (2024)"
  - "EU-Verordnung 2024/886 (Instant Payments Regulation)"
  - "EZB: TIPS (TARGET Instant Payment Settlement)"
verwandte_themen:
  - "ueberweisung-dauerauftrag.md"
  - "emz-bundesbank.md"
  - "../stufe-3-europa/tips-instant-settlement.md"
---

# SEPA Instant Credit Transfer (SCT Inst.)

## Lernziel

> - Den SCT Inst. mit technischen Anforderungen (10 Sekunden, 24/7, 100.000 EUR) beschreiben.
> - EU-Verordnung 2024/886 — Pflichten und neues Sanktionsscreening-Modell kennen.
> - TIPS und RT1 als Settlement-Infrastrukturen unterscheiden.

## Einordnung

SCT Inst. ist der modernste SEPA-Zahlungsstandard. Seit EU-Verordnung 2024/886 ist Erreichbarkeit für alle Euro-Raum-Banken bis Oktober 2025 verpflichtend. Das 10-Sekunden-Limit bei gleichzeitiger Sanktionsprüfung stellt Banken vor erhebliche technische Herausforderungen.

## Inhalt

### Kernmerkmale SCT Inst.

| Merkmal | Wert |
|---|---|
| Ausführungszeit | max. **10 Sekunden** |
| Verfügbarkeit | **24/7/365** (keine Bankfeiertage) |
| Betragslimit | **100.000 EUR** (EPC-Stand 2024) |
| Finalität | Sofort in Zentralbankgeld |
| Preis | Nicht teurer als Standard-SCT (EU-Pflicht) |

### EU-Verordnung 2024/886 — Kernanforderungen

1. **Erreichbarkeit:** Alle Euro-Raum-PSPs bis Oktober 2025; Nicht-Euro-EU-Länder bis 2027
2. **Preisgleichheit:** SCT Inst. darf nicht teurer sein als Standard-SCT
3. **Sanktionsscreening:** Kein transaktionales Echtzeit-Screening — stattdessen **tägliches Kunden-Stammdaten-Screening** gegen Listen
4. **IBAN-Name-Check (Verification of Payee):** Warnung bei IBAN/Name-Mismatch → Schutz vor APP-Fraud

### 10-Sekunden-Ablauf

| Zeit | Aktion |
|---|---|
| T = 0s | Auftragsannahme |
| T = 0–2s | Validierung, Sanktionscheck (Stammdaten), Deckungsprüfung |
| T = 2–7s | Routing + Settlement in TIPS/RT1 in Zentralbankgeld |
| T = 7–10s | Gutschrift Empfänger, Bestätigung an Auftraggeber-Bank |

### TIPS vs. RT1

| Aspekt | TIPS (EZB) | RT1 (EBA Clearing) |
|---|---|---|
| Betreiber | EZB/Eurosystem | Privat |
| Settlement | Sofort in **Zentralbankgeld** | Privates Buch → periodisches Netting |
| Finalitätsgarantie | Rechtlich (ZBG) | Vertraglich |

Beide sind **interoperabel** — eine TIPS-Bank kann an eine RT1-Bank zahlen und umgekehrt.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant K as Auftraggeber
    participant AB as Auftraggeber-Bank
    participant TIPS as TIPS / RT1
    participant EB as Empfänger-Bank
    participant E as Empfänger

    K->>AB: SCT Inst. Auftrag (T=0s)
    Note over AB: Validierung + Sanktions-Check<br/>Stammdaten (T=0–2s)
    AB->>TIPS: pacs.008 + UETR (T=2s)
    Note over TIPS: Settlement final (T=5–7s)
    TIPS->>EB: Benachrichtigung (T=7s)
    EB->>E: Gutschrift (T=8–9s)
    EB-->>AB: Positive Bestätigung (T=9–10s)
    AB->>K: Zahlung erfolgreich! (< 10s)
```

## Häufige Missverständnisse

**„Instant Payment bedeutet Echtzeit-Sanktionsscreening pro Transaktion."** Die EU-Verordnung 2024/886 ersetzt dieses Modell: PSPs prüfen täglich Kundenstammdaten gegen Listen — nicht jede Einzelzahlung in Echtzeit.

**„TIPS und RT1 sind inkompatibel."** Beide sind durch Bridging-Agreements interoperabel. Eine Bank kann via TIPS an eine RT1-Teilnehmerbank zahlen.

## Querverweise

- Voraussetzung: [SEPA-Überweisung](ueberweisung-dauerauftrag.md), [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [TIPS und Instant Settlement](../stufe-3-europa/tips-instant-settlement.md), [Sanktionsprüfung](../stufe-4-international/sanktionspruefung-azv.md)
- Verwandte Themen: [EU-Sofortzahlungsverordnung](../stufe-3-europa/sepa-verordnung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SCT Inst. Rulebook](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-instant-credit-transfer-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |
| [EU 2024/886 — Instant Payments Regulation](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R0886) | EU-Verordnung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche vier Kernanforderungen stellt EU 2024/886 an Banken für Instant Payments?
2. Warum ersetzt EU 2024/886 das transaktionale Sanktionsscreening durch ein Kunden-Stammdaten-Screening?
3. Was ist der Unterschied zwischen TIPS und RT1 hinsichtlich Settlement-Finalität?
