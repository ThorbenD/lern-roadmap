---
title: "RTGS-Grundlagen"
stufe: 1
kategorie: "Grundlagen Zahlungsinfrastruktur"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Das Funktionsprinzip von RTGS-Systemen (Einzeltransaktions-Settlement, Echtzeit, Zentralbankgeld) erklären können.
> - Das Konzept des Intraday-Kredits (Innertageskredite) und seiner Rolle in RTGS verstehen.
> - Warteschlangen-Mechanismen (FIFO, Bypass) und ihre Bedeutung für Gridlock beschreiben.
> - Globale RTGS-Systeme (TARGET2/T2, Fedwire, CHAPS, CIPS) benennen und einordnen.

## Einordnung

RTGS ist der Goldstandard für sichere und effiziente Großbetragszahlungen. Jedes bedeutende Finanzierungszentrum der Welt hat ein RTGS-System — sie sind die kritischste Zahlungsinfrastruktur einer Volkswirtschaft. Das Verständnis von RTGS-Grundlagen ist Voraussetzung für alle fortgeschrittenen Liquiditäts- und Systemrisiko-Themen.

## Inhalt

### Was ist RTGS?

RTGS steht für **Real-Time Gross Settlement** — Echtzeit-Brutto-Settlement.

**Die drei Kerncharakteristika:**

1. **Real-Time (Echtzeit):** Jede Zahlung wird sofort verarbeitet, sobald sie im System eintrifft und gedeckt ist. Es gibt keine Sammlung oder Verzögerung bis zum Tagesende.

2. **Gross (Brutto):** Jede Zahlung wird einzeln und in voller Höhe abgewickelt. Es findet kein Netting (Verrechnung) mit anderen Zahlungen statt.

3. **Settlement:** Die Buchung erfolgt in Zentralbankgeld auf den Konten der beteiligten Banken bei der Zentralbank. Das Settlement ist sofort final und unwiderruflich.

### Grundvoraussetzung: Deckung auf dem Zentralbankkonto

Für die Ausführung einer Zahlung in TARGET2/T2 (oder einem anderen RTGS) braucht die sendende Bank **ausreichend Zentralbankgeld** auf ihrem PM-Account (Payment Module Account) bei der Bundesbank:

```
Zahlungsauftrag 100 Mio. EUR → PM-Account hat 80 Mio. EUR → ZAHLUNG WIRD ZURÜCKGEHALTEN (Queue)
Zahlungsauftrag 100 Mio. EUR → PM-Account hat 120 Mio. EUR → SOFORTIGE AUSFÜHRUNG
```

### Intraday-Kredit (Innertagskredit)

Da Banken nicht alle Zahlungen des Tages vorab finanzieren können, stellen Zentralbanken **Intraday-Kredite** bereit:

**In TARGET2/T2:**
- Die Bundesbank gewährt Banken kostenfrei Innertageskredite
- **Bedingung:** Besicherung mit ESCB-fähigen Sicherheiten (Staatsanleihen, Pfandbriefe, andere zugelassene Assets)
- **Limit:** Bis zur Höhe des hinterlegten Sicherheitenwerts
- **Kosten:** Kostenfrei, da nur intraday (keine Übernachtfazilität)
- **Rückzahlung:** Bis Tagesende obligatorisch

**Mechanismus:**
1. Bank A verpfändet Staatsanleihen im Wert von 500 Mio. EUR als Collateral
2. Bundesbank gewährt 500 Mio. EUR Intraday-Kredit auf PM-Account
3. Bank A kann nun Zahlungen bis zu diesem Betrag ausführen, auch wenn eigenes Guthaben zunächst nicht ausreicht
4. Bis Tagesende wird der Intraday-Kredit durch eingehende Zahlungen oder explizite Rückzahlung abgedeckt

Falls nicht rechtzeitig zurückgezahlt: Umwandlung in Übernachtkredit (Marginal Lending Facility = MLF) zu höherem Zinssatz.

### ESCB-Sicherheitenrahmen

Das ESZB definiert, welche Wertpapiere als Collateral für Innertageskredite (und geldpolitische Operationen) akzeptiert werden:
- **Staatsanleihen** der Euro-Länder (höchste Qualität)
- **Unternehmensanleihen** mit Rating ≥ BBB-
- **Covered Bonds / Pfandbriefe** (Art. 129 CRR)
- **ABS (Asset-Backed Securities)** unter bestimmten Bedingungen
- **Aktien** (eingeschränkt)

**Haircuts:** Bei der Bewertung von Sicherheiten wendet die EZB Haircuts (Abschläge) an — z.B. 0,5% für sehr kurzlaufende Staatsanleihen, bis zu 65% für bestimmte ABS.

### Warteschlangen (Queues) in RTGS

Wenn eine Bank nicht genug Zentralbankgeld hat, kommt die Zahlung in eine **Warteschlange**:

**FIFO-Prinzip (First In, First Out):**
Standardmäßig: Zahlungen werden in der Reihenfolge ihres Eingangs abgearbeitet. Eine späte, kleine Zahlung kann nicht vor einer frühen, großen Zahlung verarbeitet werden.

**Problem:** Eine große FIFO-Zahlung kann kleine Zahlungen blockieren, obwohl die kleinen Zahlungen durch eingehende Zahlungen gedeckt wären.

**Bypass/Bypass-FIFO:**
Kleinere Zahlungen können unter bestimmten Umständen an größeren wartenden Zahlungen vorbeigezogen werden (Bypass), wenn:
- Die kleinere Zahlung gedeckt ist
- Die Zahlung dringend ist (höhere Priorität)

**Prioritäten in TARGET2/T2:**
- **URGENT (Priorität 1):** Systemrelevante Zahlungen (z.B. Settlement-Buchungen aus DNS-Systemen)
- **HIGH (Priorität 2):** Normale Interbank-Großbetragszahlungen
- **NORMAL (Priorität 3):** Kundenzahlungen, Massenzahlungen

### Gridlock — Entstehung und Konsequenz

**Gridlock:** Ein Zustand, in dem keine der wartenden Zahlungen ausgeführt werden kann, weil jede Bank auf Eingang von anderen Banken wartet, um ihre eigenen wartenden Zahlungen ausführen zu können.

**Entstehung:**
- Bank A wartet auf 200 Mio. von Bank B, bevor sie 150 Mio. an Bank C zahlen kann
- Bank B wartet auf 200 Mio. von Bank C, bevor sie 200 Mio. an Bank A zahlen kann
- Bank C wartet auf 150 Mio. von Bank A, bevor sie 200 Mio. an Bank B zahlen kann
- Zirkuläre Abhängigkeit → Gridlock

**Auflösung in TARGET2:** Algorithmen 1–6 (insbesondere Algo 4, 5, 6) erkennen solche zirkulären Abhängigkeiten und können mehrere Zahlungen **gleichzeitig** verarbeiten, wenn sie sich gegenseitig bedecken.

### RTGS vs. ACH (Automated Clearing House)

| Aspekt | RTGS | ACH |
|---|---|---|
| Betragsgröße | Groß (Millionen) | Klein-Mittel (hundert bis tausend EUR) |
| Timing | Echtzeit, sofort | Batch, 1–2 Zyklen/Tag oder Echtzeit |
| Finalität | Sofort | Deferred (DNS) oder auch sofort (Instant) |
| Volumen | Wenige hunderttausend/Tag | Millionen bis Milliarden/Tag |
| Beispiele | TARGET2, Fedwire, CHAPS | STEP2, Fedwire ACH, BACS |

### RTGS-Systeme weltweit

| System | Land/Region | Betreiber | Währung |
|---|---|---|---|
| T2 (TARGET2) | Euro-Raum | EZB/Eurosystem | EUR |
| Fedwire Funds Service | USA | Federal Reserve | USD |
| CHAPS | UK | Bank of England | GBP |
| CIPS | China | Peoples Bank of China | CNY |
| SPFS | Russland | Bank of Russia | RUB |
| SIC | Schweiz | SIX/SNB | CHF |
| BOJ-Net | Japan | Bank of Japan | JPY |

## Häufige Missverständnisse

**1. "RTGS bedeutet, dass die Zahlung sofort beim Empfänger-Kunden ankommt"**
RTGS bedeutet sofortiges Settlement zwischen Banken in Zentralbankgeld. Die Gutschrift auf dem Kundenkonto kann davon abweichen — in der Praxis erfolgt sie in der Regel zeitnah, aber nicht zwingend in Millisekunden.

**2. "Banken müssen alle erwarteten Zahlungen des Tages vorab auf ihrem Zentralbankkonto haben"**
Durch Intraday-Kredite und eingehende Zahlungen können Banken mit deutlich weniger Anfangsliquidität auskommen. Der Liquiditätsbedarf in RTGS ist dynamisch — er verändert sich über den Tagesverlauf.

**3. "Gridlock ist ein theoretisches Problem"**
Gridlock tritt in der Praxis auf, besonders in Stressphasen oder zu Tagesbeginn (wenn noch wenig Liquidität eingegangen ist). TARGET2 hat spezifische Algorithmen zur Gridlock-Auflösung, weil es ein reales Problem ist.

**4. "RTGS-Systeme in verschiedenen Ländern sind miteinander verbunden"**
RTGS-Systeme sind typischerweise national (oder regional wie TARGET2). Grenzüberschreitendes Settlement erfolgt über Korrespondenzbanken oder Linkages zwischen Systemen (z.B. TARGET2 ermöglicht Euro-Settlement für alle Euro-Länder).

## Querverweise

- Voraussetzung: [Clearing vs. Settlement](clearing-vs-settlement.md), [Gross vs. Net Settlement](gross-vs-net-settlement.md)
- Vertiefung: [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md), [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md), [Gridlock Resolution](../stufe-7-experten/gridlock-resolution.md)
- Verwandte Themen: [CHIPS und Fedwire](../stufe-4-international/chips-fedwire.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Real-time gross settlement systems (1997)](https://www.bis.org/cpmi/publ/d22.htm) | BIS Grundlagenpapier | ⭐⭐⭐⭐⭐ |
| [EZB: T2 User Detailed Functional Specifications](https://www.ecb.europa.eu/paym/target/t2/html/index.en.html) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |
| [Federal Reserve: Fedwire Funds Service](https://www.frbservices.org/financial-services/wires) | Offizielle Fed-Dokumentation | ⭐⭐⭐⭐⭐ |
| [BCBS 248: Monitoring tools for intraday liquidity management](https://www.bis.org/publ/bcbs248.htm) | BIS-Regulierungsstandard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was sind die drei Kerncharakteristika eines RTGS-Systems?
2. Erklären Sie, warum Banken Intraday-Kredite benötigen und wie das Besicherungssystem im Eurosystem funktioniert.
3. Was ist eine Zahlungs-Warteschlange (Queue) in einem RTGS-System, und was ist das FIFO-Prinzip?
4. Wie entsteht ein Gridlock, und welche Mechanismen in TARGET2 helfen, ihn aufzulösen?
5. Worin unterscheiden sich RTGS-Systeme von ACH-Systemen (Automated Clearing House)?
