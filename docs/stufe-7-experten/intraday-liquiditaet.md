---
title: "Intraday-Liquiditätsmanagement in RTGS-Systemen"
stufe: 7
kategorie: "Experten-Level"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EZB TARGET2 User Guide (2023)"
  - "BCBS Monitoring Intraday Liquidity Risk (April 2013)"
  - "Deutsche Bundesbank Zahlungsverkehrsstatistiken (2023)"
verwandte_themen:
  - "../stufe-3-europa/target2.md"
  - "gridlock-resolution.md"
  - "../stufe-5-compliance/basel-iii.md"
---

# Intraday-Liquiditätsmanagement in RTGS-Systemen

## Lernziel

> - Den Unterschied zwischen Intraday-Liquidität und Übernacht-Liquidität präzise erklären und die spezifischen Risiken im RTGS-Kontext benennen
> - Den Mechanismus des Intraday-Kredits (Daylight Overdraft) bei EZB und Federal Reserve beschreiben und die Collateral-Anforderungen quantifizieren
> - Die liquiditätssparenden Mechanismen in TARGET2 (FIFO, Bilateral Offsetting, Multilateral Offsetting) vergleichen und deren Effizienzwirkung beurteilen
> - Die BCBS-Anforderungen aus dem Intraday-Monitoring-Papier (2013) auf ein konkretes Bankportfolio anwenden und ein Intraday-Monitoring-Framework entwerfen

## Einordnung

Intraday-Liquiditätsmanagement ist das operativste und zeitkritischste Feld des Liquiditätsmanagements: Während Übernacht-Positionen mit einem Horizont von 24 Stunden steuerbar sind, können sich im RTGS-Betrieb innerhalb von Minuten kritische Engpässe bilden.
Im Gegensatz zu Netting-Systemen (DNS) erfordert RTGS die sofortige und endgültige Bereitstellung von Zentralbankgeld für jede einzelne Transaktion — eine Anforderung, die bei täglichen Settlements im Bereich von mehreren Billionen Euro zu erheblichem Liquiditätsdruck führt.
Die regulatorische Relevanz stieg nach der Finanzkrise 2008 erheblich: Der Baseler Ausschuss (BCBS) erkannte, dass die existierenden Liquiditätskennziffern LCR und NSFR den untertägigen Liquiditätsbedarf strukturell unterschätzen, und veröffentlichte 2013 ein separates Monitoring-Framework für Intraday-Liquiditätsrisiken.

## Inhalt

### Intraday-Liquidität vs. Übernacht-Liquidität

Übernacht-Liquidität bezeichnet die Fähigkeit einer Bank, ihre Verbindlichkeiten über den nächsten Geschäftstag hinaus zu erfüllen. Sie wird durch die klassischen Basel-III-Kennzahlen LCR (Liquidity Coverage Ratio) und NSFR (Net Stable Funding Ratio) gemessen.

Intraday-Liquidität hingegen beschreibt die Fähigkeit, **innerhalb eines Geschäftstages** jederzeit ausreichend Zentralbankgeld auf dem RTGS-Konto bereitzuhalten. Die Unterschiede sind fundamental:

| Dimension | Übernacht-Liquidität | Intraday-Liquidität |
|---|---|---|
| Zeithorizont | 30 Tage (LCR) / 1 Jahr (NSFR) | Minuten bis Stunden |
| Regulierungsinstrument | LCR, NSFR | BCBS Intraday Monitoring (2013) |
| Steuerungsinstrument | Asset-Liability-Management | RTGS-Queue-Management |
| Puffermechanismus | HQLA (High Quality Liquid Assets) | Intraday-Kredit / Daylight Overdraft |
| Rückgabe-Verpflichtung | Keine tägl. Rückgabe | Tagesende-Ausgleich verpflichtend |

Die besondere Herausforderung: Intraday-Liquidität ist **nicht fungibel** mit Übernacht-Liquidität. Eine Bank mit hohem HQLA-Puffer kann dennoch in einen untertägigen Liquiditätsengpass geraten, wenn die Wertpapiere nicht schnell genug zu Zentralbankgeld transformiert werden können.

### Kritikalität von Intraday-Liquidität in RTGS

In einem RTGS-System wie TARGET2 gelten folgende Charakteristika, die Intraday-Liquidität zu einem eigenständigen Risikofaktor machen:

**Bruttoabwicklung ohne Netting:** Jede Zahlung wird individuell abgewickelt. Bei TARGET2 werden täglich ca. 400.000 Transaktionen mit einem Gesamtvolumen von über 2 Billionen Euro abgewickelt (Bundesbank 2023). Jede dieser Transaktionen erfordert zum Zeitpunkt der Abwicklung ausreichendes Guthaben auf dem RTGS-Konto.

**Finalitätsdruck:** In TARGET2 gilt die RTGS-Zahlung als endgültig sobald der Buchungsbeleg erzeugt ist (Zahlungsverkehrsfinalitäts-Richtlinie 98/26/EG). Eine einmal ausgeführte Zahlung kann nicht mehr rückgängig gemacht werden. Banken müssen daher sicherstellen, dass sie bei Zahlungsausführung tatsächlich über die entsprechende Liquidität verfügen.

**Konzentration und Spitzen:** Das tägliche Liquiditätsprofil in TARGET2 zeigt charakteristische Spitzen:
- **09:00 Uhr:** Eröffnung des Systems, erste Großzahlungen aus CLS und Geldmarktfällern
- **12:00 Uhr:** Netting-Settlements europäischer STEP2-Runden und Fälligkeiten
- **15:30–17:00 Uhr:** Final-hour-Rush vor dem technischen Close (17:00 Uhr für Kunden, 18:00 Uhr für Banken)

**Systemische Interdependenz:** In einem RTGS-Netz hängt die Liquidität einer Bank von den Einzahlungen anderer Banken ab. Verzögerungen bei großen Marktteilnehmern (Too-Big-to-Delay) können kettenartig Liquiditätsengpässe auslösen.

### Intraday-Kredit (Daylight Overdraft)

Da Banken nicht immer ex-ante die exakte Höhe des benötigten Intraday-Guthabens kennen, stellen Zentralbanken **Intraday-Kredit** bereit — die Möglichkeit, das RTGS-Konto temporär zu überziehen, sofern ausreichend Sicherheiten hinterlegt sind.

**EZB / Eurosystem:**
Das Eurosystem stellt Intraday-Kredit (offiziell: Innertageskreditfazilität) im Rahmen des allgemeinen Collateral-Frameworks bereit. Die wesentlichen Parameter:

- **Kosten:** Zinsfrei (0% p.a.), da die EZB Intraday-Kredit als systemisches Stabilisierungsinstrument betrachtet
- **Sicherheiten:** Dieselben notenbankfähigen Sicherheiten wie für die Overnight-Fazilitäten (Staatsanleihen, gedeckte Schuldverschreibungen, ABS nach ECB-Zulassung)
- **Limit:** Kein explizites Einzellimit; begrenzt durch den Wert der hinterlegten Sicherheiten
- **Rückgabe:** Pflicht bis Tagesende; nicht zurückgezahlter Intraday-Kredit wird automatisch zur teuren Spitzenrefinanzierungsfazilität (MRR + 25 Basispunkte)

**Federal Reserve (USA):**
Die Fed hingegen berechnet einen Zins auf Daylight Overdrafts:
- **Kosten:** 50 Basispunkte p.a. (annualisiert, tagesanteilig berechnet)
- **Limit:** Netto Debit Cap, abhängig vom Eigenkapital und Bonität der Bank (Net Debit Cap = Eigenkapital × Multiplikator)
- Banken mit hoher Bonität (Self-Assessment) erhalten höhere Caps

### Collateral-Management für Intraday-Kredit

Das Collateral-Management für Intraday-Kredit ist operativ anspruchsvoll, da es sich auf untertägige Fristen erstreckt:

**Haircut-Systematik im Eurosystem:**
Nicht alle Sicherheiten sind gleich liquide. Das Eurosystem wendet je nach Asset-Klasse und Laufzeit Haircuts an:

| Asset-Klasse | Typischer Haircut |
|---|---|
| Staatsanleihen Kerneuropa (< 1 Jahr) | 0,5% |
| Staatsanleihen Kerneuropa (5–10 Jahre) | 3–5% |
| Covered Bonds (AAA, < 1 Jahr) | 1% |
| ABS (AAA, < 1 Jahr) | 4% |
| Ungedeckte Bankschuldverschreibungen | 12–25% |

**Triparty Collateral Management:**
Große Banken nutzen Triparty-Agenten (Clearstream, Euroclear), die das Collateral-Pooling automatisieren. Dabei werden Sicherheiten zwischen verschiedenen Fazilitäten (Overnight, Intraday, Repo) dynamisch umgeschichtet.

**Operatives Risiko:** Collateral-Mobilisierung hat Zeitlatenzen (T+0 für RTGS-zugelassene Papiere, aber Settlement-Bestätigung kann bis zu 30 Minuten dauern). In Stressphasen kann die Collateral-Beschaffung selbst zum Engpass werden.

### Liquiditätssparende Mechanismen in TARGET2

TARGET2 implementiert verschiedene Mechanismen, um den Bedarf an Intraday-Liquidität zu reduzieren:

**FIFO (First-In-First-Out):**
Im Standard-FIFO-Modus werden Zahlungen in der Reihenfolge ihres Eingangs abgewickelt. Vorteil: Einfach und transparent. Nachteil: Eine einzige große Zahlung ohne ausreichendes Guthaben blockiert alle nachfolgenden Zahlungen in der Queue — dies ist der Ursprung von Gridlock-Situationen.

**Bilateral Offsetting:**
Bei Bilateral Offsetting prüft das System kontinuierlich, ob zwei Banken sich gegenseitig Zahlungen schulden, die sich verrechnen lassen. Wenn Bank A eine offene Zahlung von 100 Mio. an Bank B hat und Bank B gleichzeitig eine offene Zahlung von 80 Mio. an Bank A, dann können beide Zahlungen mit einem Nettoliquiditätsbedarf von nur 20 Mio. abgewickelt werden.

**Multilateral Offsetting:**
Der Optimierungsalgorithmus in TARGET2 sucht nach zirkulären Ketten von offenen Zahlungen über mehrere Banken hinweg. Beispiel: A schuldet B, B schuldet C, C schuldet A — alle drei Zahlungen können simultan mit minimalem Liquiditätseinsatz abgewickelt werden.

Das TARGET2-System führt diese Optimierungsläufe in regelmäßigen Intervallen durch (alle paar Minuten). Der Algorithmus basiert auf linearer Programmierung und ist in der Lage, Ketten über viele Teilnehmer zu identifizieren.

**Verfügbare RTGS-Steuerungsoptionen für Banken:**
- Priorisierung einzelner Zahlungen (URGENT, HIGH, NORMAL)
- Reservierung von Liquidität für bestimmte Gegenparteien (Bilateral Limits)
- Zeitgesteuerte Zahlungsfreigabe (Earliest Debit Time / Latest Debit Time)
- Liquiditätstransfer zwischen RTGS-Unterkonten (z.B. für TARGET2-Securities)

### BCBS Intraday Liquidity Monitoring (2013)

Das BCBS-Papier "Monitoring Indicators for Intraday Liquidity Management" (April 2013) definiert 8 Monitoring-Indikatoren, die international tätige Banken täglich erheben und an ihre Aufsichtsbehörde melden sollen:

| Indikator | Beschreibung |
|---|---|
| 1. Daily Maximum Intraday Liquidity Usage | Höchster negativer Tagesstand auf dem RTGS-Konto |
| 2. Available Intraday Liquidity | Summe aus RTGS-Guthaben + verfügbarer Intraday-Kredit |
| 3. Total Payments | Gesamtvolumen ausgehender Zahlungen pro Tag |
| 4. Time-specific Obligations | Zahlungen mit exaktem Zeitlimit (CLS, Clearing) |
| 5. Value of Customer Payments | Weitergeleitete Kundenzahlungen (Durchlauf) |
| 6. Intraday Credit Lines Extended | Gewährte Intraday-Limits an eigene Kunden |
| 7. Timing of Intraday Payments | Verteilung der ausgehenden Zahlungen über den Tag |
| 8. Intraday Throughput | Anteil des Zahlungsvolumens, der bis 10/12/16 Uhr abgewickelt ist |

**Verhältnis zu LCR und NSFR:**
LCR misst, ob eine Bank über 30 Tage ausreichend HQLA hält (Stressszenario: 30% Outflow). NSFR misst die langfristige Finanzierungsstruktur. Beide Kennzahlen sind **tagesdurchschnittlich** konzipiert und erfassen Intraday-Spitzen strukturell nicht. Das BCBS-Intraday-Monitoring schließt diese Lücke durch hochfrequente, positionsbasierte Meldungen.

### Settlementrisiko bei Nichteinhaltung von Intraday-Limits

Wenn eine Bank die Intraday-Liquidität nicht mehr aufrechterhalten kann:

1. **Queue-Akkumulation:** Zahlungen werden in der RTGS-Queue gestapelt, nicht abgewickelt
2. **Gegenparteien erhalten keine Gutschriften:** Diese können ihrerseits keine eigenen Zahlungen ausführen → Systemische Ausbreitung
3. **Fristversäumnis bei zeitkritischen Zahlungen:** CLS hat harte Cut-off-Zeiten; eine verpasste CLS-Einzahlung hat sofortige FX-Settlement-Risiken zur Folge
4. **Zwangsmaßnahmen der Zentralbank:** Die EZB kann den Zugang zur Innertageskreditfazilität einschränken oder eine Emergency Liquidity Assistance (ELA) auslösen
5. **Reputationsschaden:** Verzögerte RTGS-Zahlungen werden von Gegenparteien sofort registriert und können Interbanken-Limits auslösen

## Ablauf / Prozess

```mermaid
gantt
    title TARGET2-Tagesablauf: Liquiditätsprofil
    dateFormat HH:mm
    axisFormat %H:%M

    section System
    TARGET2 offen (Banken)      : active, 07:00, 18:00
    TARGET2 offen (Kunden)      : 07:00, 17:00

    section Liquiditätsspitzen
    CLS-Settlement-Runde 1      : crit, 07:00, 08:00
    Morgen-Rush (Geldmarkt-Fälligk.) : crit, 08:30, 09:30
    STEP2-Netting-Settlement    : crit, 12:00, 12:30
    Final-Hour-Rush             : crit, 15:30, 17:00

    section Zentralbank-Aktivität
    Collateral-Prüfung          : 07:00, 08:00
    Intraday-Kredit verfügbar   : 07:00, 18:00
    Overnight-Fazilität öffnet  : 18:00, 18:15
```

## Häufige Missverständnisse

**Missverständnis 1: "Eine hohe LCR bedeutet keine Intraday-Liquiditätsprobleme"**
Falsch. LCR misst 30-Tage-Horizont mit Tagesdurchschnittswerten. Eine Bank kann eine LCR von 150% haben und dennoch um 11:45 Uhr keinen ausreichenden RTGS-Saldo aufweisen, weil alle HQLA als Wertpapiere gehalten werden und die Collateral-Mobilisierung Zeit benötigt. Intraday-Liquidität ist ein separates Risiko-Dimension.

**Missverständnis 2: "Intraday-Kredit der EZB ist ein normaler Kredit mit Zins"**
Falsch. Im Eurosystem ist der Intraday-Kredit (Innertageskreditfazilität) **zinsfrei**. Die EZB betrachtet ihn als systemisches Stabilisierungsinstrument. Im Gegensatz dazu berechnet die Federal Reserve 50 Basispunkte (annualisiert) auf Daylight Overdrafts. Dies ist ein wesentlicher Unterschied im Designphilosophie der RTGS-Systeme.

**Missverständnis 3: "Multilateral Offsetting eliminiert den Liquiditätsbedarf vollständig"**
Falsch. Multilateral Offsetting reduziert den Liquiditätsbedarf erheblich — in der Praxis um 30–50% laut EZB-Studien — aber nicht auf null. Es existieren immer "offene Enden" in der Zahlungskette, die echte Liquidität erfordern. Zudem ist der Algorithmus NP-hard in seiner allgemeinsten Form und wird daher mit Heuristiken gelöst, die keine perfekte Lösung garantieren.

## Querverweise

- Voraussetzung: [TARGET2 — Grundlagen und Architektur](../stufe-3-europa/target2.md)
- Vertiefung: [Gridlock Resolution](gridlock-resolution.md)
- Verwandte Themen: [Herstatt-Risiko und CLS](herstatt-risiko.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [ECB TARGET2 User Guide (2023)](https://www.ecb.europa.eu/paym/target/target2/html/index.en.html) | Offizielle Dokumentation | ⭐⭐⭐⭐⭐ |
| [BCBS Monitoring Indicators for Intraday Liquidity Management (April 2013)](https://www.bis.org/publ/bcbs248.pdf) | Regulatorisches Papier | ⭐⭐⭐⭐⭐ |
| [Deutsche Bundesbank Zahlungsverkehrsstatistiken (2023)](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/statistiken) | Statistik | ⭐⭐⭐⭐ |
| [ECB Occasional Paper — Intraday Liquidity in the Eurozone](https://www.ecb.europa.eu/pub/pdf/scpops/ecbop162.en.pdf) | Forschungspapier | ⭐⭐⭐⭐ |
| [Bech/Garrett (2012) "Intraday Liquidity Management: A Tale of Games"](https://www.newyorkfed.org/research/staff_reports/sr567) | Akademisch | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Eine Bank hat eine LCR von 140% und hält 80% ihres HQLA in Staatsanleihen. Wie kann sie dennoch in eine Intraday-Liquiditätskrise geraten, und welche operativen Maßnahmen stehen ihr innerhalb von 30 Minuten zur Verfügung?

2. Erklären Sie den Unterschied zwischen Bilateral Offsetting und Multilateral Offsetting in TARGET2 anhand eines konkreten Zahlenbeispiels mit drei Banken. Warum ist Multilateral Offsetting theoretisch NP-schwer?

3. Welche der 8 BCBS-Intraday-Monitoring-Indikatoren sind für eine rein national tätige Retailbank am relevantesten, und welche würden Sie priorisieren? Begründen Sie Ihre Auswahl.

4. Vergleichen Sie das Intraday-Kredit-Design der EZB (zinsfrei) mit dem der Federal Reserve (50 Basispunkte). Welche Verhaltensanreize entstehen durch die unterschiedliche Bepreisung für die Zahlungsplanung der Banken?

5. Eine Bank verpasst ihre CLS-Einzahlung um 09:05 Uhr aufgrund einer internen IT-Störung. Beschreiben Sie die Kaskade der Konsequenzen innerhalb der nächsten 2 Stunden.
