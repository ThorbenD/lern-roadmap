---
title: "TARGET2 / T2 — Vertieft"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EZB: T2 User Detailed Functional Specifications (2023)"
  - "EZB: TARGET2 Annual Report"
  - "EZB: Consolidation project (T2/T2S/TIPS)"
verwandte_themen:
  - "../stufe-1-fundamentals/rtgs-grundlagen.md"
  - "tips-instant-settlement.md"
  - "target2-salden.md"
---

# TARGET2 / T2 — Vertieft

## Lernziel

> - Die Entstehungsgeschichte von TARGET → TARGET2 → T2 und die technische Architektur erläutern.
> - Teilnehmertypen (Direct, Indirect, Addressable BIC) und ihre Unterschiede kennen.
> - Das Intraday-Liquiditäts-Management in T2 mit Innertageskrediten erklären.
> - Die TARGET2-Konsolidierung (März 2023) und ihre Neuerungen verstehen.

## Einordnung

TARGET2 (seit März 2023: T2) ist das Herzstück des europäischen Zahlungsverkehrssystems. Als RTGS-System für Euro-Großbetragszahlungen ist es systemkritisch für den Euroraum. Seine Entstehung, Architektur und Funktionsweise zu kennen, ist Voraussetzung für das Verständnis der europäischen Zahlungsinfrastruktur.

## Inhalt

### Historische Entwicklung

**TARGET (1999):**
TARGET (Trans-European Automated Real-time Gross settlement Express Transfer) startete am 1. Januar 1999 — dem Tag der Euro-Einführung. Es war ein dezentrales System: Jede nationale Zentralbank betrieb ihr eigenes RTGS-System; diese wurden durch Interlinking-Verbindungen verbunden. Nachteil: Unterschiedliche Plattformen, inkonsistente Dienste, hohe Betriebskosten.

**TARGET2 (2007):**
TARGET2 löste TARGET ab. Die zentrale Innovation: Eine **Single Shared Platform (SSP)**, die gemeinsam von der Banca d'Italia und der Banque de France betrieben wurde. Alle nationalen Zentralbanken migrierten auf diese Plattform. Vorteile: Einheitliche Dienste, vereinfachte Teilnahme, zentrale Liquiditätsverwaltung.

**T2 (März 2023):**
Die Konsolidierung von TARGET2 + T2S + TIPS auf einer neuen technischen Plattform. Gleichzeitig wurde ISO 20022 als natives Nachrichtenformat eingeführt (ersetzt SWIFT MT).

### T2-Architektur

**Komponenten von T2 (seit März 2023):**

**CLM (Central Liquidity Management):**
- Zentrales Liquiditätsmanagement-Modul
- Führt die Hauptkonten (MCA = Main Cash Account) jeder Bank
- Verbindet PM, TIPS und T2S im Liquiditätsfluss
- Verwaltet Innertageskredite (Intraday Credit)

**PM (Payments Module):**
- Zahlungsverarbeitungsmodul für Großbetragszahlungen
- Nachfolger des alten TARGET2-Kernmoduls
- Führt PM-Accounts (Payment Module Accounts) für Direktteilnehmer

**T2S (TARGET2-Securities):**
- Wertpapierabwicklungsplattform (seit 2015, integriert in T2)

**TIPS (TARGET Instant Payment Settlement):**
- Instant-Payment-Settlement (seit 2018, integriert in T2)

### Teilnehmertypen

**Direct Participant:**
- Hält PM-Account direkt bei einer nationalen Zentralbank
- Kann Zahlungen direkt initiieren und empfangen
- Muss alle technischen und regulatorischen Anforderungen erfüllen (ISO 20022, BIC, SWIFT-Verbindung)
- Ca. 40 direkte Teilnehmer in Deutschland (Deutsche Bank, Commerzbank, Landesbanken etc.)

**Indirect Participant:**
- Nutzt einen Direct Participant als "Sponsor" für T2-Zahlungen
- Kann keine Zahlungen direkt initiieren — läuft immer über den Direct Participant
- Technisch weniger aufwendig, aber Abhängigkeit vom Sponsor
- Ca. 90% aller deutschen Banken sind indirekte Teilnehmer

**Addressable BIC:**
- Eine Bank mit BIC, die über einen Direct Participant erreichbar ist
- Kann Zahlungen empfangen (an ihre BIC), aber keine Zahlungen selbst initiieren
- Im T2-System nicht formal registriert — nur im SWIFT-Netzwerk erreichbar

### Intraday-Liquidität und Innertageskredite

**Intraday Credit (Innertagskredit):**
Die EZB stellt Direktteilnehmern kostenfreie Innertageskredite bereit, wenn nicht genug Eigenkapital auf dem PM-Account ist:

1. Bank hinterlegt Sicherheiten (Collateral) beim ESCB (Staatanleihen, Pfandbriefe etc.)
2. Bundesbank (als NZB) gewährt Credit-Line in Höhe der bewerteten Sicherheiten (abzüglich Haircuts)
3. Bank kann Zahlungen ausführen, auch wenn PM-Account nicht vollständig gedeckt ist
4. Bis Tagesende muss der Intraday-Kredit durch eingehende Zahlungen oder explizite Repayment gedeckt sein

**Konsequenz bei Nicht-Rückzahlung:**
Nicht zurückgezahlte Innertageskredite werden in **Marginal Lending Facility (MLF)** umgewandelt — ein Übernacht-Repo-Kredit zu höherem Zins (EZB-Leitzins + Aufschlag, typisch +0,25%).

### Algorithmen 1–6 (vereinfacht)

TARGET2 nutzt sechs Algorithmen zur Zahlungsoptimierung in der Warteschlange:

| Algorithmus | Beschreibung |
|---|---|
| Algo 1 | FIFO-Verarbeitung (Standardmodus) |
| Algo 2 | Bilateral Offsetting: A wartet auf B, B auf A → gleichzeitige Ausführung |
| Algo 3 | Partial Settlement: Teilweise Ausführung wenn nicht voll gedeckt |
| Algo 4 | Multilateral Offsetting: Mehrere Banken gleichzeitig |
| Algo 5 | Erweitertes multilaterales Offsetting |
| Algo 6 | Gridlock Resolution: Auflösung zirkulärer Abhängigkeiten |

### Mindestreserve-Konten

Kreditinstitute müssen Mindestreserven bei ihrer nationalen Zentralbank halten (EZB-Satz: aktuell 1% relevanter Verbindlichkeiten, unverzinst). Diese werden auf separaten Reservekonten (Reserve Maintenance Accounts) geführt, die mit dem PM-Account verknüpft sind.

### Öffnungszeiten T2

T2 öffnet täglich (außer TARGET2-Feiertagen):
- **00:00 Uhr:** Overnight Batch-Verarbeitung beginnt
- **06:45 Uhr:** Start Tagesbetrieb
- **18:00 Uhr:** Buchungsschluss für Kundenzahlungen
- **18:45 Uhr:** Buchungsschluss für Interbank-Zahlungen
- **19:00 Uhr:** Tagesabschluss, Intraday-Kredit-Rückzahlung obligatorisch
- **19:30 Uhr:** Nachverarbeitung beginnt

**TARGET2-Feiertage:** Nur Weihnachten (25./26. Dezember) und Neujahr (1. Januar) geschlossen — kein Ostern, keine nationalen Feiertage.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BA as Deutsche Bank (Direct Participant)
    participant CLM as CLM (Liquiditätsmanagement)
    participant PM as PM (Payments Module)
    participant BB as Commerzbank (Direct Participant)

    Note over BA: Eingehende Zahlungsanweisung

    BA->>PM: Zahlungsauftrag (ISO 20022 pacs.009)
    Note over PM: Prüfung:<br/>Deckung auf PM-Account?<br/>Ja → sofort<br/>Nein → Queue

    alt PM-Account gedeckt
        PM->>PM: Belastung DB-Account<br/>Gutschrift CB-Account
        PM->>BB: Benachrichtigung (pacs.002)
        Note over PM: FINAL und UNWIDERRUFLICH
    else Intraday-Kredit benötigt
        PM->>CLM: Anfrage Intraday-Kredit
        CLM->>PM: Kredit gewährt (Collateral vorhanden)
        PM->>PM: Settlement mit Kredit
        Note over CLM: Kredit bis 19:00 Uhr<br/>zurückzuzahlen
    end
```

## Häufige Missverständnisse

**1. "TARGET2 und T2 sind verschiedene Systeme"**
T2 ist das neue (März 2023) System, das TARGET2 ersetzt und erweitert. In der Fachwelt werden beide Namen synonym verwendet. Die Kernfunktionalität (RTGS für Euro-Großbeträge) ist erhalten.

**2. "Alle Banken sind direkte T2-Teilnehmer"**
Ca. 90% aller deutschen Banken sind indirekte Teilnehmer — sie nutzen einen Direct Participant als Sponsor. Direkte Teilnahme ist technisch und regulatorisch aufwendig.

**3. "T2 ist immer geöffnet"**
T2 hat definierte Öffnungszeiten (6:45–19:00 Uhr). SCT Inst. über TIPS funktioniert 24/7, aber RTGS-Zahlungen über PM nur während der Öffnungszeiten.

**4. "Intraday-Kredite sind riskant für die Zentralbank"**
Intraday-Kredite in T2 sind vollständig besichert (ESCB-Sicherheitenrahmen). Das Ausfallrisiko für die Bundesbank ist minimal.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md), [Giralgeld vs. Zentralbankgeld](../stufe-1-fundamentals/giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md), [Gridlock Resolution](../stufe-7-experten/gridlock-resolution.md)
- Verwandte Themen: [TIPS und Instant Settlement](tips-instant-settlement.md), [TARGET2-Salden](target2-salden.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: T2 UDFS (User Detailed Functional Specifications)](https://www.ecb.europa.eu/paym/target/t2/html/index.en.html) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |
| [EZB: TARGET Annual Report](https://www.ecb.europa.eu/paym/target/html/index.en.html) | Statistik/Jahresbericht | ⭐⭐⭐⭐⭐ |
| [Bundesbank: TARGET2 / T2](https://www.bundesbank.de/de/aufgaben/zahlungsverkehr/target2) | Bundesbank-Information | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was änderte sich bei der Migration von TARGET2 auf T2 im März 2023?
2. Was ist der Unterschied zwischen einem Direct Participant und einem Indirect Participant in T2?
3. Erklären Sie, wie Intraday-Kredite in T2 funktionieren und was passiert, wenn sie nicht zurückgezahlt werden.
4. Was ist die SSP (Single Shared Platform) und von welchen Zentralbanken wird sie betrieben?
5. Welche Öffnungszeiten hat T2 und warum ist das für Banken operativ relevant?
