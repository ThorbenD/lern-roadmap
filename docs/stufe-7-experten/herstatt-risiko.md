---
title: "Herstatt-Risiko und CLS-Settlement"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS CPSS — Settlement Risk in Foreign Exchange Transactions (1996, Allsopp-Bericht)"
  - "CLS Bank International — CLS Settlement Service Description (2023)"
  - "BCBS — Supervisory Guidance for Managing Settlement Risk in FX Transactions (2013)"
verwandte_themen:
  - "./intraday-liquiditaet.md"
  - "./gridlock-resolution.md"
  - "../stufe-4-international/cls.md"
---

# Herstatt-Risiko und CLS-Settlement

## Lernziel

> - Den Herstatt-Kollaps (26.6.1974) als Ursprung des Settlement-Risikokonzepts erklären.
> - Principal Risk vs. Replacement Cost Risk abgrenzen und das Settlement Exposure Window T+2 beschreiben.
> - CLS PvP-Mechanismus (18 Währungen, ~6 Bio. USD/Tag) als Lösung für Principal Risk erklären.

## Einordnung

**Herstatt-Risiko** = Verlustrisiko bei grenzüberschreitenden FX-Transaktionen durch Zeitzonenunterschiede — eine Partei liefert, bevor die Gegenseite geliefert hat. Benannt nach dem Kollaps der Kölner Bank Herstatt KGaA am 26. Juni 1974 — direkter Anstoß für BCBS-Gründung.

## Inhalt

### Herstatt-Kollaps 1974

**26.6.1974, 15:30 Uhr Frankfurt (= 10:30 Uhr New York):** BAKred entzieht Herstatt die Banklizenz. Herstatt hatte DEM bereits empfangen — USD-Zahlungen nach New York aber noch nicht geleistet. US-Gegenparteien verloren 100% ihres Nominalbetrags. Folge: Panik im FX-Interbankenmarkt, CHIPS-Volumen –50%, BCBS-Gründung Dezember 1974.

### Principal Risk vs. Replacement Cost Risk

| Risikotyp | Definition | Verlustmaximum | Zeitpunkt |
|---|---|---|---|
| **Principal Risk** | Totalverlust des gelieferten Nominalbetrags | 100% der Transaktion | Nach Lieferung, vor Gegenlieferung |
| **Replacement Cost Risk** | Kosten für Neuabschluss zum Marktpreis | Marktbewegung (~1–5%) | Vor Settlement-Datum |

**Settlement Exposure Window (T+2):**
- T+1 18:00 Uhr: eigene Zahlung unwiderruflich (Revocability Threshold)
- T+2: Settlement-Tag — eigene Zahlung abgewickelt
- T+2 + Bestätigungszeit: Gegenleistung final bestätigt

→ Maximales Exposure: 24–48 Stunden je nach Zeitzone.

### CLS — Continuous Linked Settlement

| Kennzahl | Wert |
|---|---|
| Währungen | 18 (USD, EUR, GBP, JPY, CHF, CAD, AUD, HKD, SEK, NOK u.a.) |
| Settlement Members | ~70 G-SIBs |
| Tägliches Volumen | ~6 Bio. USD (~50% globaler FX-Markt) |
| Settlement-Fenster | 07:00–12:00 CET |
| Nettingeffizienz | ~96–97% Liquiditätseinsparung |

**PvP-Mechanismus:** CLS hält Konten bei allen Zentralbanken der teilnehmenden Währungen. Beide Seiten zahlen in CLS ein → erst nach beiderseitiger Deckung simultane Auszahlung. **Principal Risk = 0** für CLS-abgewickelte Transaktionen.

**CLSNow (seit 2015):** Real-Time-PvP für Same-Day-FX innerhalb von Minuten — ergänzt CLSSettlement (T+2).

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BankDE as Deutsche Bank (EUR)
    participant CLS as CLS Bank
    participant BankUS as JPMorgan (USD)

    Note over BankDE,BankUS: OHNE CLS — Herstatt-Szenario
    BankDE-->>BankUS: EUR geliefert (Frankfurt)
    Note over BankUS: Insolvenz — USD nie gezahlt
    BankDE-->>BankDE: Principal Loss = 100% Nominal

    Note over BankDE,BankUS: MIT CLS — PvP eliminiert Risiko
    BankDE->>CLS: EUR Pay-In (07:30 CET)
    BankUS->>CLS: USD Pay-In (08:00 CET)
    CLS->>CLS: Matching + Netting
    CLS->>BankDE: USD (simultan konditioniert)
    CLS->>BankUS: EUR (simultan konditioniert)
    Note over CLS: Principal Risk = 0 ✓
```

## Häufige Missverständnisse

**„CLS deckt den gesamten FX-Markt ab."** CLS deckt ~50% des globalen FX-Volumens. Nur 18 Währungen — keine CNY, INR, BRL. Für nicht-CLS-Währungen besteht volles Herstatt-Risiko weiterhin.

**„Principal Risk und Replacement Cost Risk sind dasselbe."** Principal Risk = 100% des Nominals (gezahlt, nicht empfangen). Replacement Cost Risk = nur die Marktbewegung (~1–5%). Regulatorisch und ökonomisch fundamentaler Unterschied.

## Querverweise

- Voraussetzung: [Intraday-Liquiditätsmanagement](./intraday-liquiditaet.md)
- Vertiefung: [CLS — Continuous Linked Settlement](../stufe-4-international/cls.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPSS — Settlement Risk in FX (1996)](https://www.bis.org/publ/work17.pdf) | BIS-Klassiker | ⭐⭐⭐⭐⭐ |
| [BCBS — FX Settlement Risk Guidance (2013)](https://www.bis.org/publ/bcbs241.pdf) | BIS-Standard | ⭐⭐⭐⭐⭐ |
| [CLS Bank — How CLS Works](https://www.cls-group.com/settlement) | Offiziell | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Rekonstruiere den Herstatt-Kollaps: Welches Zeitfenster schuf das Principal Risk, und warum konnten US-Banken die Zahlung nicht stoppen?
2. Erkläre den Unterschied zwischen Principal Risk und Replacement Cost Risk — wann tritt welches auf, und welches ist regulatorisch relevanter?
3. Erkläre den CLS PvP-Mechanismus: Wie eliminiert simultane Abwicklung das Principal Risk, und worin unterscheidet sich CLSNow von CLSSettlement?
