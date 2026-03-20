---
title: "Internationale Großbetragszahlungssysteme im Überblick"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Die wichtigsten globalen RTGS- und Großbetragszahlungssysteme nach Land/Währung kennen.
> - Gemeinsamkeiten und Unterschiede der Systeme (Betreiber, Typ, Öffnungszeiten, Volumen) einordnen.
> - Das Konzept der Währungssouveränität bei USD, EUR, GBP, JPY, CHF, CNY im Settlement-Kontext verstehen.
> - CIPS als chinesische Alternative zu SWIFT und Fedwire/CHIPS einordnen.

## Einordnung

Jede Währung hat ihr eigenes RTGS-System, das den ultimativen Settlement-Layer darstellt. Das Verständnis der globalen Systemlandschaft ist Grundvoraussetzung für das Verständnis internationaler Zahlungsströme und der geopolitischen Abhängigkeiten im Zahlungsverkehr.

## Inhalt

### Überblick: Globale RTGS-Systeme

| System | Land/Währung | Betreiber | Typ | Tagesvolumen |
|---|---|---|---|---|
| T2 (ehem. TARGET2) | Euro-Zone / EUR | EZB / Eurosystem | RTGS | ~1,8 Bio. EUR |
| Fedwire Funds Service | USA / USD | Federal Reserve | RTGS | ~4–5 Bio. USD |
| CHIPS | USA / USD | The Clearing House | Netting+Finalität | ~1,8 Bio. USD |
| CHAPS | Großbritannien / GBP | Bank of England | RTGS | ~350 Mrd. GBP |
| BOJ-NET | Japan / JPY | Bank of Japan | RTGS | ~100 Bio. JPY |
| SIC | Schweiz / CHF | SIX Group (SNB) | RTGS | ~140 Mrd. CHF |
| CIPS | China / CNY (RMB) | PBOC / SWIFT JV | RTGS+Netting | wachsend |
| CHATS | Hongkong / HKD, USD | HKMA / HKICL | RTGS | mehrere Währungen |
| LVTS/Lynx | Kanada / CAD | Payments Canada | RTGS | ~200 Mrd. CAD |

### T2 — Euro-RTGS des Eurosystems

**Vollständiger Name:** TARGET2 (Trans-European Automated Real-Time Gross Settlement Express Transfer System) — seit März 2023 in der konsolidierten T2-Plattform

**Betreiber:** EZB im Auftrag des Eurosystems (Banca d'Italia + Banque de France als technische Betreiber der bisherigen SSP — seit 2023 neue T2-Plattform)

**Teilnehmer:** Ca. 1.000 direkte Teilnehmer, ca. 57.000 indirekte Teilnehmer via BIC-Weiterleitung

**Öffnungszeiten (CET):**
- Nacht-Settlement: ab 19:30 Uhr (Vorabend)
- Tagesbetrieb: 07:00–18:00 Uhr
- Cut-off Kundenzahlungen: 17:00 Uhr
- Cut-off Interbank: 18:00 Uhr

**Besonderheit:** T2 schließt an Feiertagen im Eurosystem (ca. 4 TARGET-Closing-Days pro Jahr: Neujahr, Karfreitag, Ostermontag, 1. Mai, Weihnachten 25./26.12.)

### Fedwire & CHIPS — USD-Settlement

Detailliert in [CHIPS und Fedwire](chips-fedwire.md) beschrieben. Zusammenfassung:

- **Fedwire:** RTGS der Federal Reserve, ~9.000 Teilnehmer, ~4–5 Billionen USD täglich
- **CHIPS:** Multilaterales Netting (The Clearing House), ~50 Großbanken, ~1,8 Billionen USD täglich
- **Beide gemeinsam** verarbeiten den überwiegenden Teil der globalen USD-Großbetragszahlungen

### CHAPS — GBP-RTGS der Bank of England

**Vollständiger Name:** Clearing House Automated Payment System

**Betreiber:** Bank of England (seit November 2017, davor: CHAPS Clearing Company, ein Konsortium der Mitgliedsbanken)

**Öffnungszeiten (GMT/BST):** 06:00–18:00 Uhr

**Volumen:** Ca. 350–400 Milliarden GBP täglich (ca. 45.000–50.000 Transaktionen)

**Reform 2017:** Die Bank of England übernahm den Betrieb von CHAPS von der privatrechtlichen CHAPS Clearing Company. Hintergrund: Systemrelevanz erforderte direktere Zentralbankverantwortung.

**Besonderheit RTGS-Erneuerung:** Die Bank of England modernisiert RTGS (RTGS Renewal Programme, Einführung ab 2025–2026), mit ISO 20022-Umstellung und verbesserter Resilienz.

### BOJ-NET — JPY-RTGS der Bank of Japan

**Vollständiger Name:** Bank of Japan Financial Network System

**Betreiber:** Bank of Japan

**Öffnungszeiten (JST):** 09:00–21:00 Uhr (Verlängerung bis 21:00 Uhr ermöglicht Überlappung mit US-Marktöffnung)

**Besonderheit:** Japan hat zeitzonenbedingte Überlappungsprobleme mit US- und Europa-Märkten. Die verlängerten BOJ-NET-Zeiten mildern dies.

**JGB Settlement:** Die Bank of Japan betreibt auch das JGB-Settlement (Japanese Government Bonds) über BOJ-NET — vergleichbar mit Fedwire Securities in den USA.

### SIC — CHF-RTGS der Schweizer Nationalbank

**Vollständiger Name:** Swiss Interbank Clearing

**Betreiber:** SIX Group AG (privates Schweizer Finanzinfrastruktur-Unternehmen), unter Aufsicht der SNB (Schweizerische Nationalbank)

**Besonderheit:** SIC ist faktisch ein 24-Stunden-System — es öffnet bereits um 17:00 Uhr des Vortags (nach EURO Settlement-Ende) und schließt um 16:15 Uhr. Dies ermöglicht sehr frühe CHF-Zahlungen.

**SIC5:** 2023 wurde SIC5 (neue Generation) eingeführt mit ISO 20022-nativer Verarbeitung.

### CIPS — CNY/RMB-Settlement Chinas

**Vollständiger Name:** Cross-Border Interbank Payment System

**Betreiber:** CIPS Co., Ltd. — ein Joint Venture der Peoples Bank of China (PBOC) mit chinesischen Staatsbanken und internationalen Institutionen

**Hintergrund:** CIPS wurde 2015 lanciert als chinesische Alternative/Ergänzung zu SWIFT für RMB-Zahlungen. Ziele:
1. Erleichterung der RMB-Internationalisierung
2. Reduzierung der Abhängigkeit von USD-Korrespondenzbanken für RMB-Zahlungen
3. Geopolitische Resilienz gegen potenzielle SWIFT-Sanktionen

**CIPS Phasen:**
- **CIPS Phase 1 (2015):** RTGS für RMB-Großbetragszahlungen
- **CIPS Phase 2 (2018):** Erweiterung um Netting-Funktionen (Batch-Clearing am Tagesende)

**Teilnehmer:** Stand 2023: Ca. 1.400 indirekte Teilnehmer in über 100 Ländern, ca. 100 direkte Teilnehmer

**CIPS vs. SWIFT:**
- CIPS ist ein Settlement-System (wie T2/Fedwire) — es bewegt Zentralbankgeld
- SWIFT ist ein Nachrichtennetzwerk — es bewegt Informationen
- CIPS nutzt teilweise SWIFT-Nachrichten für die Kommunikation, hat aber auch ein eigenes Nachrichtenformat
- Chinas Ziel: Langfristig CIPS als eigenständige Alternative zu SWIFT + Fedwire für RMB-Transaktionen

**Geopolitischer Kontext:**
Nach dem Russland-SWIFT-Ausschluss 2022 beschleunigte sich die internationale Nutzung von CIPS — insbesondere für Russland (russische Banken nutzen CIPS für RMB-Transaktionen als SWIFT-Ersatz).

### SPFS — Russlands SWIFT-Alternative

Russlands **System for Transfer of Financial Messages (SPFS)** wurde nach den ersten SWIFT-Ausschlussdrohungen (2014 Ukraine-Krise) entwickelt. SPFS ist ein Nachrichtensystem (wie SWIFT), kein Settlement-System. Es deckt primär den russischen Inlandsmarkt ab.

### Zeitzonenproblem bei globalem Zahlungsverkehr

Ein praktisches Problem im internationalen Zahlungsverkehr: Die Settlement-Fenster der RTGS-Systeme überlappen sich nur begrenzt.

| System | Betriebszeiten (UTC) | Überlappung mit T2 |
|---|---|---|
| T2 (EUR) | 05:00–16:00 UTC | — |
| Fedwire (USD) | 02:00–23:30 UTC | Gut (ca. 12 Stunden) |
| CHAPS (GBP) | 06:00–17:00 UTC | Gut (ca. 11 Stunden) |
| BOJ-NET (JPY) | 00:00–12:00 UTC | Eingeschränkt (ca. 7 Stunden) |
| SIC (CHF) | 15:00 (Vortag)–15:15 UTC | Gut (ca. 10 Stunden) |

**Konsequenz:** FX-Transaktionen mit Währungspaaren wie EUR/JPY haben ein enges gemeinsames Settlement-Fenster — was das Herstatt-Risiko erhöht (→ [Herstatt-Risiko](../stufe-7-experten/herstatt-risiko.md)).

### CLS — Payment-versus-Payment für FX

CLS (Continuous Linked Settlement) ist die Lösung für das Herstatt-Risiko bei Devisengeschäften. CLS ist selbst kein RTGS, sondern ein speziales Settlement-System, das beide Seiten eines FX-Geschäfts simultan abwickelt (Payment-versus-Payment).

**Betreiber:** CLS Bank International (New York), reguliert durch Fed

**CLS-Mitglieder:** Ca. 18 Settlement Members (direkte Teilnahme), darunter alle größten FX-Banken

**Abgewickelte Währungen:** 18 Währungen (USD, EUR, GBP, JPY, CHF, CAD, AUD, HKD, SGD, NZD, DKK, NOK, SEK, ILS, HUF, MXN, ZAR, KRW)

**Volumen:** Ca. 6–7 Billionen USD täglich (Stand 2023) — CLS ist damit eines der volumenstärksten Settlement-Systeme weltweit

## Ablauf / Prozess

```mermaid
graph TD
    subgraph Europa
        T2[T2 / TARGET2<br/>EUR-RTGS<br/>EZB / Eurosystem]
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
    CHAPS <-->|FX GBP/USD via CLS| CLS
    BOJNET <-->|FX JPY/USD via CLS| CLS

    SWIFT[SWIFT<br/>Nachrichtennetzwerk<br/>verbindet alle Systeme]

    T2 -.->|Zahlungsanweisungen via| SWIFT
    Fedwire -.->|Zahlungsanweisungen via| SWIFT
    CHAPS -.->|Zahlungsanweisungen via| SWIFT
```

## Häufige Missverständnisse

**1. "SWIFT ist ein Zahlungssystem wie T2 oder Fedwire"**
SWIFT ist ein Nachrichtennetzwerk — es überträgt Zahlungsanweisungen. Das eigentliche Settlement findet in den RTGS-Systemen (T2, Fedwire, CHAPS etc.) statt. SWIFT bewegt kein Geld.

**2. "CIPS ist eine vollständige SWIFT-Alternative"**
CIPS ist ein Settlement-System für CNY — vergleichbar mit Fedwire, nicht mit SWIFT. CIPS hat auch ein eigenes Nachrichtenformat, aber für nicht-CNY-Zahlungen bleibt SWIFT das dominante Netzwerk.

**3. "CLS ist ein RTGS-System"**
CLS ist ein spezialisiertes Payment-versus-Payment Settlement-System für FX-Transaktionen. Es ist kein allgemeines RTGS.

**4. "Alle RTGS-Systeme sind 24/7"**
Die meisten RTGS-Systeme haben begrenzte Öffnungszeiten (typisch 07:00–18:00 Uhr lokaler Zeit). Nur TIPS (EUR Instant) und einige Instant-Payment-Systeme laufen 24/7.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md), [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md)
- Vertiefung: [CHIPS und Fedwire](chips-fedwire.md), [Herstatt-Risiko](../stufe-7-experten/herstatt-risiko.md)
- Verwandte Themen: [SWIFT Netzwerk und Governance](swift-netzwerk-governance.md), [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Red Book](https://www.bis.org/cpmi/publ/d97.htm) | BIS-Referenzwerk | ⭐⭐⭐⭐⭐ |
| [BIS CPMI Payment Statistics](https://www.bis.org/statistics/payment_stats.htm) | Statistiken | ⭐⭐⭐⭐⭐ |
| [CLS: How CLS Works](https://www.cls-group.com/about/what-we-do/) | CLS-Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Nennen Sie drei globale RTGS-Systeme und ordnen Sie sie ihrer Währung und ihrem Betreiber zu.
2. Warum ist CIPS für China geopolitisch wichtig — und worin unterscheidet es sich von SWIFT?
3. Warum führt das Zeitzonenproblem bei FX-Transaktionen zwischen JPY und EUR zu erhöhtem Herstatt-Risiko?
4. Was ist CLS, und welches Problem löst es im internationalen FX-Settlement?
5. Welche RTGS-Systeme verarbeiten USD, und was ist der Unterschied zwischen Fedwire und CHIPS?
