---
title: "Herstatt-Risiko und FX-Abwicklungsrisiko"
stufe: 7
kategorie: "Experten-Level"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "BIS CPSS — Settlement Risk in Foreign Exchange Transactions (1996, Allsopp-Bericht)"
  - "CLS Bank International — CLS Settlement Service Description (2023)"
  - "BCBS — Supervisory Guidance for Managing Settlement Risk in FX Transactions (2013)"
verwandte_themen:
  - "intraday-liquiditaet.md"
  - "gridlock-resolution.md"
  - "../stufe-4-international/cls.md"
---

# Herstatt-Risiko und FX-Abwicklungsrisiko

## Lernziel

> - Den Herstatt-Kollaps von 1974 in seinem historischen Kontext rekonstruieren und die kausale Verbindung zur modernen Settlement-Risikoregulierung herstellen
> - Principal Risk und Replacement Cost Risk als zwei Dimensionen des FX-Settlement-Risikos unterscheiden und deren jeweilige Maximalhöhe quantifizieren
> - Den CLS-Mechanismus (Continuous Linked Settlement) als PvP-Lösung in seinen technischen Details beschreiben: Settlement-Fenster, Funding-Prozess, Währungspaare
> - Die BCBS-Anforderungen aus dem FX-Settlement-Risiko-Papier (2013) auf ein Bankportfolio mit FX-Handelsgeschäft anwenden und die erforderlichen Kontroll- und Limitstrukturen entwerfen

## Einordnung

Das Herstatt-Risiko, benannt nach dem spektakulären Kollaps des Kölner Bankhauses Bankhaus Herstatt KGaA am 26. Juni 1974, ist das bekannteste Beispiel für Settlement-Risiko im internationalen Devisenhandel und war der direkte Anstoß für die Gründung des Baseler Ausschusses für Bankenaufsicht (BCBS).
Es steht paradigmatisch für ein fundamentales Problem im globalen Zahlungsverkehr: Wenn zwei Zahlungen in verschiedenen Zeitzonen abgewickelt werden, entsteht ein Zeitfenster, in dem eine Seite bereits gezahlt hat, die andere jedoch noch nicht — ein Fenster, in dem ein Ausfall eine vollständige Nicht-Leistung produzieren kann.
Die Lösung durch CLS (Continuous Linked Settlement), die 2002 in Betrieb ging, gilt als eine der bedeutendsten Infrastrukturinnovationen im Zahlungsverkehr der letzten Jahrzehnte und reduziert das PvP-Risiko für die an CLS teilnehmenden Währungspaare auf nahezu null.

## Inhalt

### Der Herstatt-Bank-Kollaps 1974

**Chronologie:**
Bankhaus Herstatt KGaA war eine mittelgroße deutsche Privatbank mit einem weitgehend unbekannten Engagement in Devisenspekulation. Im ersten Halbjahr 1974 hatte die Bank über ihre Devisenhändler massive, ungesicherte Spekulationspositionen aufgebaut — primär gegen den US-Dollar — und dabei buchhalterisch Verluste über ihren Eigenkapitalstand hinaus akkumuliert.

Am **26. Juni 1974, um 15:30 Uhr Frankfurter Zeit**, entzog das Bundesaufsichtsamt für das Kreditwesen (BAKred, Vorläufer der BaFin) der Bank die Banklizenz und ordnete die Liquidation an. Der entscheidende Zeitpunkt: 15:30 Uhr Frankfurt entspricht **10:30 Uhr New York** — mitten im Handelstag.

**Das Zeitfenster-Problem:**
Zahlreiche amerikanische Banken hatten an diesem Tag Deutsche Mark an Herstatt gezahlt (DEM-Beinzahlung, Fälligkeit Frankfurt-Zeit, vollständig abgewickelt durch Bundesbank). Die Gegenleistung — die USD-Zahlung über das New Yorker CHIPS-System — war noch nicht geflossen.

Mit Entzug der Banklizenz um 15:30 Uhr Frankfurt stellte Herstatt sämtliche Auslandszahlungen ein. Amerikanische Banken, die ihre DEM bereits geliefert hatten, erhielten keine USD-Gegenleistung. Die Verluste beliefen sich auf mehrere hundert Millionen USD.

**Systemische Konsequenzen:**
- Panik im Interbanken-Devisenmarkt: Banken weigerten sich, FX-Transaktionen mit unbekannten Gegenparteien abzuschließen
- Starke Einschränkung des CHIPS-Clearingvolumens (Rückgang um ~50%)
- Mittelbare Auslösung der Gründung des Baseler Ausschusses für Bankenaufsicht (BIS, Dezember 1974)

### Settlement-Risiko: Konzeptionelle Grundlagen

**Definition:**
Settlement-Risiko (Abwicklungsrisiko) ist das Risiko, dass eine Transaktion nicht wie vereinbart abgewickelt wird — d.h., dass eine Partei ihre Leistung erbracht hat, die Gegenleistung jedoch ausbleibt.

Im FX-Kontext entsteht das Risiko durch das **Zeitfenster zwischen Zahlung und Gegenleistung** (Settlement Exposure Window):
- Es beginnt, wenn die eigene Zahlung unwiderruflich veranlasst ist (Revocability Threshold)
- Es endet, wenn die Gegenleistung endgültig bestätigt ist (Final Receipt Confirmation)

**Principal Risk (Hauptrisiko):**
Das Risiko, den **vollen Nennbetrag** der gelieferten Währung zu verlieren. Im Herstatt-Fall: Amerikanische Banken verloren 100% ihrer gelieferten DEM-Beträge. Principal Risk ist das maximale Settlement-Risiko.

**Replacement Cost Risk (Wiederbeschaffungsrisiko):**
Das Risiko, dass nach einem Ausfall einer Gegenpartei die ausgefallene FX-Transaktion zu einem ungünstigeren Kurs neu abgeschlossen werden muss. Replacement Cost Risk = aktueller Marktwert der offenen Position × Kursveränderung seit Abschluss. Dieses Risiko ist das Marktrisiko-Äquivalent des Credit-Risikos und typischerweise deutlich kleiner als Principal Risk.

**Settlement Exposure Window (zeitliche Abfolge):**
Ein typisches FX-Settlement T+2 hat folgendes Zeitfenster:
- **Trade Date (T):** FX-Abschluss
- **T+1:** Revocability Threshold — eigene Zahlung kann nicht mehr widerrufen werden (ca. 18:00 Uhr T+1)
- **T+2:** Settlement Day — eigene Zahlung wird abgewickelt (Fälligkeit)
- **T+2 + Bestätigungszeit:** Gegenleistung wird endgültig bestätigt

Das maximale Exposure-Fenster beträgt damit in der Praxis 24–48 Stunden (je nach Zeitzonendifferenz).

### FX Settlement Risiko: PvP (Payment vs. Payment) als Lösung

**Payment vs. Payment (PvP)** ist das Prinzip, nach dem beide Seiten einer FX-Transaktion simultan und konditioniert abgewickelt werden: Die eigene Zahlung wird nur dann endgültig, wenn die Gegenleistung ebenfalls gesichert ist.

PvP eliminiert Principal Risk vollständig: Da keine Partei zahlt, ohne gleichzeitig die Gegenleistung zu erhalten, kann kein einseitiger Verlust entstehen.

**Umsetzungsherausforderung:**
PvP über verschiedene Zeitzonen ist technisch nicht trivial: Die Zentralbanken für USD (Fed), EUR (EZB), JPY (Bank of Japan) etc. operieren in unterschiedlichen Zeitfenstern. Eine direkte simultane Abwicklung erfordert eine neutrale Mittelsinstanz, die die Zeitfenster überbrückt.

### CLS (Continuous Linked Settlement): Mechanismus

CLS Bank International (gegründet 1997, operational seit 2002) ist die institutionelle Antwort auf das Herstatt-Risiko. CLS operiert als **Multi-Currency-Settlement-System** für FX-Transaktionen.

**Grundprinzip:**
CLS hält Konten bei allen Zentralbanken der teilnehmenden Währungen. Eine FX-Transaktion zwischen zwei Banken wird über CLS abgewickelt: Bank A zahlt USD an CLS, Bank B zahlt EUR an CLS, CLS transferiert USD an B und EUR an A — simultan. Principal Risk = 0.

**CLS-Struktur:**

| Parameter | Details |
|---|---|
| Settlement-Währungen (2024) | 18 Währungen (USD, EUR, GBP, JPY, CHF, CAD, AUD, HKD, SEK, NOK, DKK, NZD, SGD, ZAR, ILS, HUF, MXN, KRW) |
| Direkte CLS-Mitglieder (Settlement Members) | ca. 70 global systemrelevante Banken |
| Third-Party-Clients | ca. 25.000 Finanzinstitutionen über Nostro-Agenten |
| Tägliches Abwicklungsvolumen | ca. 6 Billionen USD (ca. 50% des globalen FX-Marktes) |
| Settlement-Fenster | 07:00–12:00 CET |

**CLS-Settlement-Prozess (Tagesablauf):**

1. **Trade Submission (T):** Beide Gegenparteien übermitteln die Transaktionsdetails an CLS
2. **Matching:** CLS gleicht die Transaktionen ab (beide Seiten müssen identisch melden)
3. **Netting:** CLS berechnet für jedes Mitglied eine Netto-Funding-Position pro Währung
4. **Funding-Fenster (07:00–12:00 CET):** Mitglieder zahlen in einem Pay-In-Schedule in CLS ein
5. **Pay-Out:** CLS zahlt nach erfolgtem Pay-In die Gegenwährungen aus

**Pay-In-Schedule:**
CLS berechnet für jedes Mitglied täglich einen Funding-Plan: Wann muss wie viel in welcher Währung einbezahlt werden. Der Plan ist so gestaltet, dass CLSs Gesamtposition zu jedem Zeitpunkt multilateral netto-positiv bleibt ("Always-In-Credit" Prinzip).

### CLSSettlement vs. CLSNow

**CLSSettlement (klassisch):**
T+2-basierte Abwicklung im täglichen Settlement-Fenster. Der Standard für den klassischen Devisenterminhandel.

**CLSNow (seit 2015):**
Real-Time-PvP-Settlement für Same-Day-FX-Transaktionen und FX-Spot. CLSNow ermöglicht finale Abwicklung innerhalb von Minuten statt am nächsten Tag. Wichtig für algorithmischen Handel und High-Frequency-FX.

### Basel III und BCBS-Anforderungen an FX Settlement Risiko

Das BCBS-Papier "Supervisory Guidance for Managing Risks Associated with the Settlement of Foreign Exchange Transactions" (2013) formuliert Erwartungen an die FX-Settlement-Risk-Governance:

- **Policies and Procedures:** Explizite schriftliche FX-Settlement-Risikopolitik
- **Settlement Exposure Measurement:** Tägliche Messung des Settlement-Exposure-Fensters
- **Limits:** Bilaterale Settlement-Exposure-Limits für jede Gegenpartei (getrennt von Kreditlinien)
- **CLS-Priorisierung:** Präferenz für PvP-Abwicklung über CLS wo immer möglich
- **Residual Risk Management:** Für Währungen ohne CLS-Abdeckung: manuelle PvP-Vereinbarungen oder spezielle Collateral-Vereinbarungen

**Eigenkapitalanforderungen (CRR):**
CLS-abgewickelte FX-Transaktionen haben in der Regel ein Risikogewicht von 0% (PvP = kein Principal Risk). Non-CLS-FX unterliegt den CVA-Anforderungen und Settlement-Risk-Zuschlägen nach CRR Art. 378.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BankA as Bank A (USD-Zahler)
    participant BankB as Bank B (EUR-Zahler)
    participant Fed as Fed (USD-RTGS)
    participant EZB as EZB TARGET2 (EUR)

    rect rgb(255, 200, 200)
        Note over BankA, EZB: OHNE CLS — Herstatt-Szenario
        BankA->>Fed: USD-Zahlung an Bank B (9:00 NY-Zeit)
        Fed->>BankB: USD gutgeschrieben ✓
        Note over BankB, EZB: Bank B in Insolvenz um 15:30 Frankfurt = 10:30 NY
        BankB--xEZB: EUR-Zahlung an Bank A AUSGEBLIEBEN
        Note over BankA: Principal Risk realisiert: USD verloren!
    end

    rect rgb(200, 255, 200)
        Note over BankA, EZB: MIT CLS — PvP-Mechanismus
        BankA->>CLS Bank: USD Pay-In (07:30 CET)
        BankB->>CLS Bank: EUR Pay-In (08:00 CET)
        Note over CLS Bank: Bilateral Matching + Netting
        CLS Bank->>BankA: EUR-Auszahlung (simultan konditioniert)
        CLS Bank->>BankB: USD-Auszahlung (simultan konditioniert)
        Note over BankA, BankB: Principal Risk = 0 ✓
    end
```

## Häufige Missverständnisse

**Missverständnis 1: "CLS deckt den gesamten FX-Markt ab"**
Falsch. CLS deckt ca. 50% des globalen FX-Volumens ab (nach BIS-Triennial-Survey). Erstens sind nur 18 Währungen in CLS eingebunden — viele Emerging-Market-Währungen (CNY, INR, BRL etc.) sind nicht enthalten. Zweitens entscheiden sich manche Marktteilnehmer aus Kostengründen gegen CLS. Für nicht-CLS-Transaktionen bleibt das volle Herstatt-Risiko bestehen.

**Missverständnis 2: "Replacement Cost Risk und Principal Risk sind dasselbe"**
Falsch. Principal Risk ist der vollständige Verlust des gezahlten Betrags (100% des Nominals). Replacement Cost Risk ist nur das Marktrisiko der offenen Position — typischerweise 1–5% des Nominals (tagesaktuelle Marktbewegung). Nach einem Ausfall vor Settlement-Datum (aber nach Abschluss) gilt nur Replacement Cost Risk; nach einem Ausfall nach eigener Zahlung aber vor Empfang der Gegenleistung gilt Principal Risk. Der Unterschied ist regulatorisch erheblich: Principal Risk wird als Counterparty Credit Risk behandelt.

**Missverständnis 3: "Nach der Einführung von CLS ist Herstatt-Risiko kein Thema mehr"**
Falsch. CLS hat das Risiko für abgedeckte Währungspaare drastisch reduziert, aber nicht eliminiert. Erstens: CLSNow und CLSSettlement lassen einen Residual-Risiko-Zeitraum beim Matching offen. Zweitens: CLS selbst ist eine zentrale Gegenpartei — ein CLS-Ausfall wäre ein katastrophales systemisches Ereignis. Drittens: Für Währungen außerhalb von CLS (ca. 50% des Marktes nach Volumen) bleibt das volle Herstatt-Risiko bestehen, und BCBS-Anforderungen gelten weiterhin.

## Querverweise

- Voraussetzung: [Intraday-Liquiditätsmanagement in RTGS](intraday-liquiditaet.md)
- Vertiefung: [CLS — Continuous Linked Settlement](../stufe-4-international/cls.md)
- Verwandte Themen: [Gridlock Resolution](gridlock-resolution.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPSS — Settlement Risk in Foreign Exchange Transactions (1996)](https://www.bis.org/publ/work17.pdf) | Offizielles Dokument | ⭐⭐⭐⭐⭐ |
| [CLS Bank — How CLS Mitigates Settlement Risk](https://www.cls-group.com/settlement) | Offizielle Dokumentation | ⭐⭐⭐⭐⭐ |
| [BCBS — Supervisory Guidance FX Settlement Risk (2013)](https://www.bis.org/publ/bcbs241.pdf) | Regulatorisches Papier | ⭐⭐⭐⭐⭐ |
| [BIS Triennial Central Bank Survey (2022)](https://www.bis.org/statistics/rpfx22.htm) | Statistik | ⭐⭐⭐⭐ |
| [Galati (2002) — Settlement Risk in FX Markets — CLS Inception](https://www.bis.org/publ/qtrpdf/r_qt0212e.pdf) | Forschungspapier | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Rekonstruieren Sie den Herstatt-Kollaps aus Sicht einer amerikanischen Gegenpartei, die an diesem Tag USD/DEM gehandelt hatte. In welcher Phase des Settlement-Prozesses war die Bank und welches Risiko hat sich realisiert?

2. Eine Bank handelt täglich 500 Mio. EUR/USD auf T+2-Basis außerhalb von CLS. Berechnen Sie das theoretische maximale Principal-Risk-Exposure an einem gegebenen Tag, wenn das Settlement-Exposure-Fenster 36 Stunden beträgt. Wie verändert sich diese Zahl bei Nutzung von CLS?

3. Warum ist CLS Bank selbst als systemrelevante Institution einzustufen, und welche Aufsichtsmechanismen existieren, um einen CLS-Ausfall zu verhindern und abzufedern?

4. Erläutern Sie den Unterschied zwischen CLSSettlement und CLSNow hinsichtlich Settlement-Zeitpunkt, Netting-Effizienz und Eignung für verschiedene FX-Instrumententypen.

5. Das BCBS-Papier (2013) fordert bilaterale Settlement-Exposure-Limits, die von Kreditlinien getrennt zu führen sind. Erklären Sie die Logik dahinter: Warum ist eine integrierte Steuerung über Kreditlinien nicht ausreichend?
