---
title: "Wholesale CBDC & DLT-Interbanken-Settlement"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS Innovation Hub – mBridge: Connecting Economies Through CBDC (2022)"
  - "BIS – Project Helvetia Phase III (2023)"
  - "Deutsche Bundesbank – Trigger-Lösung für DLT-Plattformen"
verwandte_themen:
  - "./tokenisierte-bankeinlagen.md"
  - "./digitaler-euro-cbdc.md"
  - "./rwa-tokenisierung.md"
---

# Wholesale CBDC & DLT-Interbanken-Settlement

## Lernziel

> - Retail CBDC von Wholesale CBDC abgrenzen und typische wCBDC-Use-Cases benennen.
> - mBridge, Helvetia Phase III und die Bundesbank Trigger-Lösung beschreiben.
> - Bundesbank Trigger-Lösung von echtem wCBDC abgrenzen.

## Einordnung

**Wholesale CBDC (wCBDC):** Digitales Zentralbankgeld ausschließlich für Finanzinstitute — Zentralbankreserven existieren faktisch bereits digital, aber wCBDC bringt **DLT-basierte Programmierbarkeit und Cross-Border-Interoperabilität**.

## Inhalt

### wCBDC-Projekte im Überblick

| Projekt | Zentralbanken | Währungen | Status (2024) |
|---|---|---|---|
| **mBridge** | PBOC, HKMA, BOT, CBUAE | CNY, HKD, THB, AED | **MVP live** (Juni 2024) |
| **Helvetia III** | SNB | CHF | **Produktiv** (2023) — erste echte wCBDC |
| **Jura** | SNB, Banque de France | CHF, EUR | Pilot abgeschlossen |
| **Agora** | 7 ZBs (inkl. Fed NY, EZB) | Multi | Design-Phase |
| **Trigger-Lösung** | Bundesbank | EUR | Produktiv (kein echtes wCBDC) |

**mBridge:** Ersetzt US-Dollar-Korrespondenzbanken für CNY/HKD/THB/AED-Transaktionen. September 2022 Pilot: 20 Banken, $22 Mio. in 164 Transaktionen. Geopolitisch: China ist Gründungsmitglied — potenzielle Umgehung des USD-Dominanz.

**Helvetia Phase III (2023):** SNB stellte erstmals echtes wCHF für tokenisierte Wertpapierabwicklung auf SIX Digital Exchange (SDX) zur Verfügung. Goldman Sachs, Citi, Basler KB nutzten echtes Zentralbankgeld — **weltweit erste produktive wCBDC-Nutzung**.

**Jura (2021):** Atomares PvP (EUR↔CHF) zwischen Banque de France und SNB auf R3 Corda — eliminiert Herstatt-Risiko bei FX-Settlement.

**Bundesbank Trigger-Lösung:** Smart Contract auf DLT → löst Trigger aus → T2 führt Zahlung in klassischem Zentralbankbuchgeld aus → Bestätigung zurück. **Kein Token-Transfer auf DLT** — pragmatische Brücke ohne echtes wCBDC.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BankDE as Deutsche Bank (DE)
    participant mBridge as mBridge Ledger
    participant BankHK as HSBC Hong Kong
    participant Bundesbank as Bundesbank-Knoten
    participant HKMA as HKMA-Knoten

    BankDE->>Bundesbank: EUR → wEUR mint
    Bundesbank->>mBridge: wEUR ausgeben
    BankDE->>mBridge: FX: wEUR → wHKD
    mBridge->>mBridge: Atomares PvP gleichzeitig
    mBridge->>BankHK: wHKD gutschreiben
    BankHK->>HKMA: wHKD einlösen → HKD
    Note over BankDE,BankHK: Kein Herstatt-Risiko, Sekunden
```

## Häufige Missverständnisse

**„Wholesale CBDC ist dasselbe wie der Digitale Euro."** Der Digitale Euro ist ein **Retail** CBDC-Konzept für Bürger. wCBDC ist ausschließlich für Finanzinstitute im Interbanken-Verkehr.

**„Die Bundesbank Trigger-Lösung ist ein echtes wCBDC."** Die Trigger-Lösung überbrückt DLT-Plattformen mit T2 — aber das Settlement erfolgt in klassischem Zentralbankbuchgeld, nicht in DLT-Tokens.

## Querverweise

- Verwandte Themen: [Tokenisierte Bankeinlagen](./tokenisierte-bankeinlagen.md)
- Verwandte Themen: [Digitaler Euro (CBDC)](./digitaler-euro-cbdc.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS – mBridge Project](https://www.bis.org/about/bisih/topics/cbdc/mcbdc_bridge.htm) | BIS-Projekt | ⭐⭐⭐⭐⭐ |
| [BIS – Project Helvetia Phase III (2023)](https://www.bis.org/publ/othp64.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |
| [Bundesbank – Trigger-Lösung](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/digitales-geld/trigger-loesung) | Bundesbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre Retail CBDC vs. Wholesale CBDC: Für welche Use Cases ist wCBDC konzipiert?
2. Beschreibe mBridge: Teilnehmer, Ziel, MVP-Status und geopolitische Implikation.
3. Erkläre die Bundesbank Trigger-Lösung: Wie funktioniert sie, und warum ist sie kein echtes wCBDC?
