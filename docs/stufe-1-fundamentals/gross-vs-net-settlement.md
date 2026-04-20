---
title: "Gross vs. Net Settlement"
stufe: 1
kategorie: "Grundlagen Zahlungsinfrastruktur"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS CPMI: Real-time gross settlement systems (1997)"
  - "EZB: TARGET2 User Detailed Functional Specifications"
  - "EBA Clearing: EURO1 System Description"
verwandte_themen:
  - "clearing-vs-settlement.md"
  - "rtgs-grundlagen.md"
  - "target2-vertieft.md"
---

# Gross vs. Net Settlement

## Lernziel

> - RTGS und DNS in Funktionsweise, Vor- und Nachteilen vergleichen.
> - Bilaterales und multilaterales Netting erklären und quantitativ bewerten.
> - Hybridmodelle (RTGS mit Offsetting-Algorithmen) wie TARGET2 einordnen.

## Einordnung

Die Wahl zwischen Gross- und Net-Settlement bestimmt den grundlegenden Trade-off eines Zahlungssystems: **Liquiditätseffizienz vs. Settlement-Sicherheit**. Moderne Systeme kombinieren beide Ansätze.

## Inhalt

### RTGS vs. DNS

| Merkmal | **RTGS** | **DNS (Deferred Net Settlement)** |
|---|---|---|
| Abwicklung | Sofort, einzeln, brutto | Gesammelt, am Tagesende, netto |
| Liquiditätsbedarf | Hoch (volle Deckung je Zahlung) | Niedrig (bis 95 % Ersparnis durch Netting) |
| Settlement-Finalität | Sofort | Deferred (Tagesende) |
| Systemisches Risiko | Gering | Hoch (Teilnehmerausfall → Domino) |
| Beispiele | TARGET2/T2, Fedwire, CHAPS | EURO1 (End-of-Day via TARGET2) |

### Multilaterales Netting — Liquiditärsersparnis

5 Banken, Brutto-Volumen 1 Mrd. EUR → nach multilateralem Netting nur noch **50–100 Mio. EUR in ZBG** = **90–95 % Ersparnis**.

### Hybridmodell TARGET2: Algorithmen 1–6

TARGET2 bleibt ein RTGS (jede Buchung sofort final), nutzt aber Offsetting-Algorithmen:

| Algorithmus | Funktion |
|---|---|
| Algo 2 | Bilateral Offsetting: Bank A wartet auf B, B auf A → beide gleichzeitig |
| Algo 4/5 | Multilaterales Offsetting über mehrere Banken |
| Algo 6 | Gridlock Resolution: zirkuläre Abhängigkeiten auflösen |

## Ablauf / Prozess

```mermaid
graph LR
    subgraph RTGS
        R_BA[Bank A] -->|100 Mio sofort| R_BB[Bank B]
        R_BB -->|80 Mio sofort| R_BA
        R_BB -->|50 Mio sofort| R_BC[Bank C]
        R_BC -->|120 Mio sofort| R_BA
        Note_R[Liquiditätsbedarf:<br/>350 Mio ZBG gesamt]
    end

    subgraph DNS_Netting
        D_CL[Clearinghaus] -->|Netting| D_NET[Nettopositionen]
        D_NET -->|A erhält B: 20 Mio netto| D_SET[Settlement via RTGS]
        D_NET -->|C zahlt A: 70 Mio netto| D_SET
        Note_D[Liquiditätsbedarf:<br/>90 Mio ZBG = 74% Ersparnis!]
    end

    style Note_R fill:#FFE5B4
    style Note_D fill:#90EE90
```

## Häufige Missverständnisse

**„RTGS ist immer besser als DNS."**
Massenzahlungssysteme (Millionen kleiner Transaktionen täglich) sind mit DNS deutlich effizienter. Großbetragssysteme nutzen RTGS für sofortige Finalität.

**„TARGET2-Algorithmen machen TARGET2 zu einem DNS-System."**
TARGET2 bleibt ein RTGS — jede Settlement-Buchung ist sofort final. Die Algorithmen optimieren Reihenfolge und Gleichzeitigkeit, netten aber keine Verbindlichkeiten.

## Querverweise

- Voraussetzung: [Clearing vs. Settlement](clearing-vs-settlement.md)
- Vertiefung: [RTGS-Grundlagen](rtgs-grundlagen.md), [Gridlock Resolution](../stufe-7-experten/gridlock-resolution.md)
- Verwandte Themen: [STEP2 und EURO1](../stufe-2-inland/step2-euro1.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Real-time gross settlement systems (1997)](https://www.bis.org/cpmi/publ/d22.htm) | BIS | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: EURO1 Rulebook](https://www.ebaclearing.eu/services/euro1/) | System-Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erklären Sie den fundamentalen Unterschied zwischen RTGS und DNS bezüglich Liquiditätsbedarf und Settlement-Timing.
2. Was passiert in einem DNS-System, wenn der größte Netto-Zahler am Settlement-Tag ausfällt?
3. Warum ist TARGET2 trotz seiner Offsetting-Algorithmen weiterhin ein RTGS-System?
