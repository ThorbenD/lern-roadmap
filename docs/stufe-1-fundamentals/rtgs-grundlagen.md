---
title: "RTGS-Grundlagen"
stufe: 1
kategorie: "Grundlagen Zahlungsinfrastruktur"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS CPMI: Real-time gross settlement systems (1997)"
  - "EZB: T2 User Detailed Functional Specifications (2023)"
  - "Federal Reserve: Fedwire Funds Service"
verwandte_themen:
  - "gross-vs-net-settlement.md"
  - "clearing-vs-settlement.md"
  - "target2-vertieft.md"
---

# RTGS-Grundlagen

## Lernziel

> - Das Funktionsprinzip von RTGS (Einzeltransaktions-Settlement, Echtzeit, Zentralbankgeld) erklären.
> - Intraday-Kredit und Warteschlangen-Mechanismen (FIFO, Bypass, Prioritäten) beschreiben.
> - Globale RTGS-Systeme benennen und einordnen.

## Einordnung

RTGS ist der Goldstandard für sichere Großbetragszahlungen. Jedes bedeutende Finanzzentrum betreibt ein RTGS-System — sie sind die kritischste Zahlungsinfrastruktur einer Volkswirtschaft.

## Inhalt

### Die drei Kerncharakteristika

- **Real-Time:** Jede Zahlung wird sofort verarbeitet — keine Sammelverarbeitung
- **Gross:** Jede Zahlung wird einzeln und in voller Höhe abgewickelt — kein Netting
- **Settlement:** Buchung in Zentralbankgeld, sofort final und unwiderruflich

### Intraday-Kredit (Innertagskredit)

Banken können nicht alle Tagesausgaben vorab finanzieren. Die Bundesbank gewährt deshalb kostenfreie Innertageskredite:
- **Bedingung:** Besicherung mit ESCB-fähigen Wertpapieren (Staatsanleihen, Pfandbriefe)
- **Rückzahlung:** Bis Tagesende obligatorisch; sonst Umwandlung in Übernachtkredit (MLF, höherer Zins)

### Warteschlangen und Prioritäten

Zahlung ohne ausreichende Deckung → **Warteschlange (Queue)**:

| Priorität | Beschreibung |
|---|---|
| URGENT | Systemrelevante Zahlungen (DNS-Settlement-Buchungen) |
| HIGH | Normale Interbank-Großbetragszahlungen |
| NORMAL | Kundenzahlungen, Massenzahlungen |

**Bypass:** Gedeckte Kleinzahlungen können höhere wartende Zahlungen überholen. **Gridlock:** Zirkuläre Abhängigkeit → Algorithmen 4–6 in TARGET2 lösen durch simultane Verarbeitung auf.

## Ablauf / Prozess

```mermaid
graph TD
    subgraph Wichtige RTGS-Systeme weltweit
        T2[T2 — Euro-Raum<br/>EZB/Eurosystem]
        FW[Fedwire — USA<br/>Federal Reserve / USD]
        CH[CHAPS — UK<br/>Bank of England / GBP]
        CI[CIPS — China<br/>PBoC / CNY]
    end

    T2 --- EUR[Euro-Settlement<br/>RTGS 24/5]
    FW --- USD[USD-Settlement<br/>~3,5 Bio. USD/Tag]
    CH --- GBP[GBP-Settlement<br/>~500 Mrd. GBP/Tag]
    CI --- CNY[CNY-Settlement<br/>Internalisierung RMB]

    style T2 fill:#003399,color:#fff
    style FW fill:#002868,color:#fff
    style CH fill:#C8102E,color:#fff
    style CI fill:#DE2910,color:#fff
```

## Häufige Missverständnisse

**„RTGS bedeutet, dass die Zahlung sofort beim Endkunden ankommt."**
RTGS beschreibt das Settlement zwischen Banken in Zentralbankgeld. Die Gutschrift auf dem Kundenkonto erfolgt zeitnah, aber separat durch die Empfängerbank.

**„Gridlock ist ein theoretisches Problem."**
Gridlock tritt in der Praxis auf, besonders zu Tagesbeginn. TARGET2 hat spezifische Algorithmen (4–6) zur Auflösung, weil es ein reales operatives Problem ist.

## Querverweise

- Voraussetzung: [Clearing vs. Settlement](clearing-vs-settlement.md), [Gross vs. Net Settlement](gross-vs-net-settlement.md)
- Vertiefung: [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md), [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md)
- Verwandte Themen: [CHIPS und Fedwire](../stufe-4-international/chips-fedwire.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Real-time gross settlement systems (1997)](https://www.bis.org/cpmi/publ/d22.htm) | BIS | ⭐⭐⭐⭐⭐ |
| [EZB: T2 User Detailed Functional Specifications](https://www.ecb.europa.eu/paym/target/t2/html/index.en.html) | EZB | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was sind die drei Kerncharakteristika eines RTGS-Systems?
2. Erklären Sie, warum Banken Intraday-Kredite benötigen und wie das Besicherungssystem im Eurosystem funktioniert.
3. Was ist ein Gridlock, und welche Mechanismen in TARGET2 helfen, ihn aufzulösen?
