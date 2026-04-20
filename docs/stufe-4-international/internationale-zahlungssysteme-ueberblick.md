---
title: "Internationale Großbetragszahlungssysteme im Überblick"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS CPMI: Red Book — Payment Systems in the CPSS Countries"
  - "BIS CPMI: Statistics on Payment, Clearing and Settlement Systems"
  - "EZB: Payment Statistics"
verwandte_themen:
  - "chips-fedwire.md"
  - "../stufe-3-europa/target2-vertieft.md"
  - "swift-netzwerk-governance.md"
---

# Internationale Großbetragszahlungssysteme im Überblick

## Lernziel

> - Wichtigste globale RTGS-Systeme nach Währung, Betreiber und Volumen kennen.
> - CIPS als chinesische Alternative zu SWIFT/Fedwire einordnen.
> - CLS (Payment-versus-Payment) für FX verstehen.

## Einordnung

Jede Währung hat ihr eigenes RTGS-System als ultimativen Settlement-Layer. Das Zeitzonenproblem und CIPS/SPFS als geopolitische Reaktionen sind prüfungsrelevant.

## Inhalt

### Globale RTGS-Systeme

| System | Währung | Betreiber | Tagesvolumen |
|---|---|---|---|
| **T2** (TARGET2) | EUR | EZB / Eurosystem | ~1,8 Bio. EUR |
| **Fedwire** | USD | Federal Reserve | ~4–5 Bio. USD |
| **CHIPS** | USD | The Clearing House | ~1,8 Bio. USD |
| **CHAPS** | GBP | Bank of England | ~350 Mrd. GBP |
| **BOJ-NET** | JPY | Bank of Japan | ~100 Bio. JPY |
| **SIC** (SIC5) | CHF | SIX Group / SNB | ~140 Mrd. CHF |
| **CIPS** | CNY | PBOC / Joint Venture | wachsend |

### CIPS — Chinas RMB-Settlement

CIPS (Cross-Border Interbank Payment System, 2015) ist Chinas eigenständiges Zahlungssystem:
- **Phase 1 (2015):** RTGS für RMB-Großbetragszahlungen
- **Phase 2 (2018):** Zusätzlich Netting-Funktionen
- **Ziele:** RMB-Internationalisierung, Reduzierung der USD-Abhängigkeit, geopolitische Resilienz gegen SWIFT-Sanktionen
- ~100 direkte, ~1.400 indirekte Teilnehmer (2023)

**CIPS ≠ SWIFT:** CIPS ist ein Settlement-System (wie T2/Fedwire), SWIFT ist ein Nachrichtennetzwerk. CIPS nutzt teilweise SWIFT-Nachrichten, hat aber ein eigenes Format.

**SPFS:** Russlands Nachrichtensystem (wie SWIFT, kein Settlement) — deckt primär den Inlandsmarkt ab.

### Zeitzonenproblem

| System | Betriebszeiten (UTC) | Überlappung mit T2 |
|---|---|---|
| T2 (EUR) | 05:00–16:00 | — |
| Fedwire (USD) | 02:00–23:30 | ~11 Stunden |
| CHAPS (GBP) | 06:00–17:00 | ~11 Stunden |
| BOJ-NET (JPY) | 00:00–12:00 | ~7 Stunden |
| SIC (CHF) | 15:00 (Vt.)–15:15 | ~10 Stunden |

Enges Fenster EUR/JPY → erhöhtes Herstatt-Risiko.

### CLS — FX Payment-versus-Payment

**CLS Bank International** (New York, reguliert durch Fed) löst das Herstatt-Risiko bei Devisengeschäften durch simultane Abwicklung beider FX-Legs (PvP):
- 18 Settlement Members (alle großen FX-Banken)
- 18 Währungen (USD, EUR, GBP, JPY, CHF, CAD u.a.)
- ~6–7 Bio. USD täglich (2023)

## Ablauf / Prozess

```mermaid
graph TD
    subgraph Europa
        T2[T2 / TARGET2<br/>EUR-RTGS<br/>EZB]
        CHAPS[CHAPS<br/>GBP-RTGS<br/>Bank of England]
        SIC[SIC<br/>CHF-RTGS<br/>SIX / SNB]
    end

    subgraph USA
        Fedwire[Fedwire<br/>USD-RTGS<br/>Federal Reserve]
        CHIPS[CHIPS<br/>USD-Netting<br/>The Clearing House]
    end

    subgraph Asien
        BOJNET[BOJ-NET<br/>JPY-RTGS<br/>Bank of Japan]
        CIPS[CIPS<br/>CNY-RTGS<br/>PBOC]
    end

    CLS[CLS Bank<br/>FX PvP Settlement<br/>18 Währungen]

    T2 <-->|FX EUR/USD via CLS| CLS
    Fedwire <-->|FX USD/EUR via CLS| CLS
    BOJNET <-->|FX JPY/USD via CLS| CLS
```

## Häufige Missverständnisse

**„SWIFT ist ein Zahlungssystem wie T2."** SWIFT ist ein Nachrichtennetzwerk. Settlement findet in RTGS-Systemen statt — SWIFT bewegt kein Geld.

**„CIPS ist eine vollständige SWIFT-Alternative."** CIPS ist ein CNY-Settlement-System (wie Fedwire), nicht ein Nachrichtennetz (wie SWIFT). Für Nicht-CNY-Zahlungen bleibt SWIFT dominant.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md), [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md)
- Vertiefung: [CHIPS und Fedwire](chips-fedwire.md), [Herstatt-Risiko](../stufe-7-experten/herstatt-risiko.md)
- Verwandte Themen: [SWIFT Netzwerk](swift-netzwerk-governance.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Red Book](https://www.bis.org/cpmi/publ/d97.htm) | BIS-Referenzwerk | ⭐⭐⭐⭐⭐ |
| [CLS: How CLS Works](https://www.cls-group.com/about/what-we-do/) | CLS-Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Nennen Sie drei globale RTGS-Systeme mit Währung und Betreiber.
2. Warum ist CIPS für China geopolitisch wichtig — und worin unterscheidet es sich von SWIFT?
3. Was ist CLS, welches Problem löst es, und welche Währungen deckt es ab?
