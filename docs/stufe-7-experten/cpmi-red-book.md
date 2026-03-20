---
title: "BIS CPMI Red Book: Zahlungsverkehrsstatistiken und PFMI-Rahmenwerk"
stufe: 7
kategorie: "Experten-Level"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "BIS CPMI — Statistics on Payment, Clearing and Settlement Systems in the CPMI Countries (Red Book, 2023)"
  - "CPMI-IOSCO — Principles for Financial Market Infrastructures (PFMI, April 2012)"
  - "BIS Annual Economic Report 2023"
verwandte_themen:
  - "target2-salden-politisch.md"
  - "../stufe-5-compliance/regulierung-ueberblick.md"
  - "payment-strategie-banken.md"
---

# BIS CPMI Red Book: Zahlungsverkehrsstatistiken und PFMI-Rahmenwerk

## Lernziel

> - Das CPMI-Mandat, die Mitgliederstruktur und die Abgrenzung zu nationalen Regulierungsbehörden präzise erläutern und die Rolle des CPMI im globalen Governance-Gefüge des Zahlungsverkehrs verorten
> - Den Aufbau und Inhalt des BIS Red Book interpretieren: Transaktionsvolumina lesen, Systemausfallstatistiken verstehen und Zeitreihenvergleiche zwischen Ländern korrekt durchführen
> - Die 24 PFMI-Prinzipien (CPMI-IOSCO 2012) in ihrer Struktur überblicken und die besonders kritischen Prinzipien für RTGS-Systeme vs. CCPs identifizieren
> - Den Unterschied zwischen Oversight (Zentralbank) und Regulation (Gesetzgeber/Aufsichtsbehörde) im Kontext von Zahlungssystemen erläutern und reale Beispiele für Konflikte und Kooperationen nennen

## Einordnung

Das BIS Red Book ist die wichtigste Statistikquelle für internationalen Zahlungsverkehr und bietet den einzigen systematischen, länderübergreifenden Vergleich von Zahlungssystemdaten; für jeden Experten des Zahlungsverkehrs ist die Fähigkeit, Red-Book-Daten korrekt zu lesen und zu interpretieren, eine unverzichtbare Basiskompetenz.
Das CPMI (Committee on Payments and Market Infrastructures), das das Red Book herausgibt, ist gleichzeitig eines der einflussreichsten Standard-Setting-Bodies im globalen Finanzsystem: Die gemeinsam mit IOSCO entwickelten PFMI-Prinzipien (2012) sind heute de-facto-Standard für die Regulierung von Finanzmarktinfrastrukturen weltweit.
Die Unterscheidung zwischen dem technisch-juristischen Begriff "Oversight" (Überwachung durch Zentralbanken) und dem legislativen Begriff "Regulation" (Regulierung durch staatliche Behörden) ist zentral für das Verständnis der Governance-Architektur von Zahlungssystemen.

## Inhalt

### CPMI: Mandat und Mitglieder

Das **Committee on Payments and Market Infrastructures (CPMI)** ist ein Ausschuss der Bank für Internationalen Zahlungsausgleich (BIS) in Basel. Es wurde 1990 als CPSS (Committee on Payment and Settlement Systems) gegründet und 2014 in CPMI umbenannt, um die erweiterte Zuständigkeit für Marktinfrastrukturen zu reflektieren.

**Mandat:**
- Förderung der Sicherheit und Effizienz von Zahlungs-, Clearing- und Settlement-Systemen sowie -Infrastrukturen
- Entwicklung globaler Standards und Empfehlungen
- Monitoring von Entwicklungen im globalen Zahlungsverkehr
- Veröffentlichung statistischer Daten (Red Book)

**Mitglieder:**
28 Zentralbanken aus den wichtigsten Volkswirtschaften, darunter:
- Federal Reserve (USA)
- EZB / Eurosystem
- Deutsche Bundesbank
- Bank of England
- Bank of Japan
- People's Bank of China
- Bank of Canada
- Reserve Bank of Australia

**Wichtig: CPMI ist kein Gesetzgeber.** CPMI-Dokumente sind Empfehlungen und Standards, keine verbindlichen Rechtsakte. Die Bindungswirkung entsteht durch nationale Umsetzung.

### BIS Red Book: Inhalt, Struktur und Erscheinungsweise

Das **"Statistics on Payment, Clearing and Settlement Systems in the CPMI Countries"** (kurz: Red Book, wegen seiner roten Einbandfarbe) erscheint **jährlich** mit Daten des Vorjahres.

**Struktur:**
1. **Teil 1: Comparative Tables** — Länderübergreifende Tabellen für alle CPMI-Länder
2. **Teil 2: Country Tables** — Länderspezifische Detailtabellen für jedes CPMI-Mitgliedsland
3. **Anhang: Methodological Notes** — Erläuterungen zu Datendefinitionen und Abgrenzungen

**Inhalt der Tabellen:**

| Kategorie | Beispielkennzahlen |
|---|---|
| Cashless Payments | Transaktionsanzahl und -volumen nach Instrument (Überweisung, Lastschrift, Karte, Check) |
| Interbank Settlement | Volumen in RTGS-Systemen (Anzahl, Wert) |
| Securities Settlement | Transaktionen in Wertpapierverwahrungssystemen (CSDs) |
| Retail Payments | POS-Zahlungen, ATM-Transaktionen |
| Payment System Incidents | Ausfallzeiten, Verfügbarkeitsquoten |

**Wie Red-Book-Daten gelesen werden:**
Ein häufiger Fehler ist der direkte Volumenvergleich ohne BIP-Normierung. Das korrekte Vorgehen:

- **Payment System Turnover Ratio** = Wertvolumen im RTGS / BIP des Landes (gibt an, wie oft das BIP täglich durch das RTGS-System fließt)
- Typische Werte: TARGET2 ca. 60–80× pro Jahr (d.h. das BIP der Eurozone fließt alle 4–5 Tage durch TARGET2)
- **Per-Capita-Vergleiche** für Retail-Zahlungen (Anzahl bargeldloser Transaktionen pro Einwohner und Jahr)
- **Instrumentenmix** als Indikator für die Zahlungsverkehrs-"Reife" eines Landes (Check-Anteil hoch = weniger entwickelt)

### CPMI-IOSCO PFMI (2012): Überblick

Die **Principles for Financial Market Infrastructures** (PFMI), veröffentlicht im April 2012 durch CPMI und IOSCO (International Organization of Securities Commissions), sind der wichtigste globale Standard für Finanzmarktinfrastrukturen (FMIs).

**Geltungsbereich:**
Die PFMI gelten für:
- **SIPS** (Systemically Important Payment Systems): RTGS-Systeme, große DNS-Systeme
- **CSDs** (Central Securities Depositories): Wertpapierverwahrung
- **CCPs** (Central Counterparties): Zentrale Gegenparteien für Derivate und Wertpapiere
- **TRs** (Trade Repositories): Handelsregistrierung

**24 Prinzipien in 9 Kategorien:**

| Kategorie | Prinzipien |
|---|---|
| Allgemeine Organisation | 1. Rechtliche Grundlage, 2. Governance |
| Credit/Liquidity Risk | 3. Risk-Management-Framework, 4. Credit Risk, 5. Collateral, 6. Margin, 7. Liquiditätsrisiko |
| Settlement | 8. Settlement-Finalität, 9. Geldabwicklung, 10. Physische Lieferung |
| CSD/SSS-spezifisch | 11. CSD-Regeln, 12. Wertpapierleihe |
| Default Management | 13. Teilnehmer-Default-Regeln, 14. Segregation |
| Allgemeines Geschäftsrisiko | 15. Allgemeines Geschäftsrisiko, 16. Depot- und Investitionsrisiken |
| Operational Risk | 17. Operationelles Risiko |
| Access | 18. Zugangsanforderungen, 19. Gestufte Partizipation, 20. FMI-Verbindungen |
| Effizienz | 21. Effizienz, 22. Kommunikationsstandards |
| Transparenz | 23. Offenlegung, 24. Marktdaten |

**Besonders kritische Prinzipien für RTGS:**
- **P3 (Risk-Management-Framework):** Umfassendes, dokumentiertes Risk-Framework
- **P7 (Liquiditätsrisiko):** Ausreichend qualifizierte Liquiditätspuffer, tägliche Stresstests
- **P8 (Settlement-Finalität):** Unbedingte Finalität ab definiertem Zeitpunkt
- **P17 (Operationelles Risiko):** Recovery-Time-Objective (RTO) von 2 Stunden, Recovery-Point-Objective (RPO) von 0

### Oversight vs. Regulation: Konzeptionelle Unterscheidung

**Oversight (Überwachung):**
Oversight ist eine spezifische Funktion von Zentralbanken gegenüber Zahlungssystemen. Es ist eine **informale, kooperative** Form der Überwachung, die auf dem "public interest mandate" der Zentralbanken basiert.

Charakteristika:
- Keine Rechtssetzungskompetenz (Zentralbank kann keine bindenden Normen erlassen)
- Instrumente: Monitoring, Dialog, moral suasion, Empfehlungen
- Ziel: Sicherheit und Effizienz des Zahlungsverkehrs
- Rechtsgrundlage: Häufig nur informale Vereinbarungen

**Regulation (Regulierung):**
Regulation erfolgt durch staatliche Gesetzgeber oder Aufsichtsbehörden mit formaler Rechtsetzungskompetenz.

Charakteristika:
- Verbindliche Rechtsnormen (Gesetze, Verordnungen)
- Instrumente: Genehmigung, Lizenzierung, Sanktionen
- Ziel: Variiert (Verbraucherschutz, Systemstabilität, Wettbewerb)
- Beispiele: PSD2 (EU-Richtlinie), UK Payment Systems Regulator (PSR)

**Spannungsfeld:**
In manchen Jurisdiktionen überschneiden sich Oversight und Regulation. In der EU übernimmt die EZB die Oversight-Funktion für TARGET2 und EURO1, während die nationale Gesetzgebung (z.B. deutsches ZAG) die formale Regulierungsebene bildet.

### BIS Innovation Hub: Neue Zahlungstechnologien

Das **BIS Innovation Hub** (gegründet 2019) ist die Forschungs- und Entwicklungseinheit der BIS für neue Zahlungstechnologien. Mit Standorten in Basel, Hongkong, Singapur, Stockholm, London und weiteren Städten arbeitet das Hub an Projekten zu:

- **CBDC (Central Bank Digital Currency):** Wholesale-CBDC-Experimente (mBridge, Jura, Helvetia)
- **DLT-basierte Settlement:** Tokenisierung von Zentralbankgeld
- **Cross-border Payments:** G20-Roadmap-Umsetzung (SWIFT-Alternative?)
- **FX-Settlement:** Multilaterale FX-Plattformen (Project Dunbar)

Das Hub hat keinen normativen Auftrag, sondern konzentriert sich auf Proof-of-Concept-Experimente und veröffentlicht Ergebnisse zur Informierung von Politik und Praxis.

## Ablauf / Prozess

```mermaid
graph TB
    subgraph BIS_Ebene["BIS Basel — Internationale Ebene"]
        BIS[Bank für Internationalen Zahlungsausgleich BIS]
        CPMI[CPMI<br/>Committee on Payments and<br/>Market Infrastructures]
        IOSCO[IOSCO<br/>International Organization of<br/>Securities Commissions]
        Hub[BIS Innovation Hub]
        CPMI_IOSCO[PFMI-Prinzipien 2012<br/>Gemeinsamer Standard]
    end

    subgraph Nationale_ZB["Nationale Zentralbanken — Oversight"]
        BB[Deutsche Bundesbank<br/>Oversight TARGET2-DE]
        ECB[EZB<br/>Oversight TARGET2, EURO1]
        FED[Federal Reserve<br/>Oversight Fedwire]
        BOE[Bank of England<br/>Oversight CHAPS]
    end

    subgraph Regulierung["Nationale/EU-Regulierung — Regulation"]
        BaFin[BaFin<br/>Regulierung ZAG]
        EBA[EBA<br/>PSD2-Regulierung]
        PSR[UK PSR<br/>Zahlungssystem-Regulierer]
    end

    subgraph FMIs["Finanzmarktinfrastrukturen"]
        TARGET2[TARGET2<br/>RTGS]
        EURO1[EURO1<br/>DNS]
        CLS[CLS Bank<br/>FX Settlement]
        LCH[LCH Clearnet<br/>CCP]
    end

    BIS --> CPMI
    BIS --> Hub
    CPMI --> CPMI_IOSCO
    IOSCO --> CPMI_IOSCO

    CPMI --> BB
    CPMI --> ECB
    CPMI --> FED
    CPMI --> BOE

    CPMI_IOSCO -.->|Standard-Adoption| Nationale_ZB
    CPMI_IOSCO -.->|Standard-Adoption| Regulierung

    BB -->|Oversight| TARGET2
    ECB -->|Oversight| TARGET2
    ECB -->|Oversight| EURO1
    FED -->|Oversight| CLS

    BaFin -->|Regulation| TARGET2
    EBA -->|PSD2-Rahmen| FMIs

    style CPMI_IOSCO fill:#FFD700
    style BIS fill:#4169E1,color:#fff
    style CPMI fill:#1E90FF,color:#fff
```

## Häufige Missverständnisse

**Missverständnis 1: "CPMI-Empfehlungen sind verbindliches Recht"**
Falsch. CPMI-Dokumente (einschließlich PFMI) sind technische Standards und Empfehlungen ohne bindende Rechtswirkung. Sie werden von nationalen Gesetzgebern und Aufsichtsbehörden in nationales Recht umgesetzt — mit Spielräumen und nationalen Anpassungen. In der EU sind die PFMI z.B. in der EMIR-Verordnung (für CCPs) und der Zahlungskonten-Verordnung verankert, aber mit eigenständiger EU-Regulierungsebene.

**Missverständnis 2: "Red-Book-Daten sind direkt international vergleichbar"**
Falsch. Die Methodological Notes des Red Book weisen explizit darauf hin, dass Länderdaten aufgrund unterschiedlicher Definitionen, Abgrenzungen und Meldesysteme nur bedingt direkt vergleichbar sind. Beispiel: Was als "große RTGS-Überweisung" gilt, unterscheidet sich zwischen Ländern. Die BIP-Normierung (Turnover Ratio) reduziert Verzerrungen, eliminiert sie aber nicht vollständig.

**Missverständnis 3: "Oversight und Regulation sind gleichwertige Instrumente zur Systemsteuerung"**
Falsch. Oversight hat strukturell schwächere Durchsetzungsmechanismen als Regulation: Eine Zentralbank kann eine FMI im Oversight-Rahmen empfehlen, ihre Liquiditätspuffer zu erhöhen, hat aber kein direktes Mittel, diese Empfehlung rechtlich durchzusetzen. Regulation hingegen umfasst Genehmigungsvorbehalte, Sanktionen und Lizenzrücknahme. Für systemkritische Infrastrukturen wird daher zunehmend eine formale Regulierungsebene zusätzlich zur Oversight als notwendig angesehen (z.B. UK Payment Systems Regulation Act 2013).

## Querverweise

- Voraussetzung: [TARGET2-Salden und EZB-Geldpolitik](target2-salden-politisch.md)
- Vertiefung: [Regulierung im Überblick](../stufe-5-compliance/regulierung-ueberblick.md)
- Verwandte Themen: [Payment-Strategie von Banken](payment-strategie-banken.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI Red Book 2023](https://www.bis.org/cpmi/publ/d247.htm) | Statistik / Offiziell | ⭐⭐⭐⭐⭐ |
| [CPMI-IOSCO PFMI (April 2012)](https://www.bis.org/cpmi/publ/d101a.pdf) | Standard-Dokument | ⭐⭐⭐⭐⭐ |
| [BIS Annual Economic Report 2023](https://www.bis.org/publ/arpdf/ar2023e.htm) | Offizieller Jahresbericht | ⭐⭐⭐⭐ |
| [CPMI — Monitoring of PFMI (2023)](https://www.bis.org/cpmi/publ/d218.htm) | Oversight-Bericht | ⭐⭐⭐⭐ |
| [BIS Innovation Hub — Annual Report 2023](https://www.bis.org/about/bisih/publications.htm) | Forschung | ⭐⭐⭐ |

## Verständnisfragen

1. Ein Analyst möchte die "Zahlungsverkehrs-Intensität" von Deutschland und den USA aus dem BIS Red Book vergleichen. Welche Kennzahl würden Sie empfehlen, wie berechnen Sie diese, und welche methodischen Einschränkungen müssen Sie beachten?

2. Erläutern Sie die Unterscheidung zwischen Oversight und Regulation anhand des Beispiels der Deutschen Bundesbank und BaFin in Bezug auf TARGET2. Welche konkreten Instrumente hat jede Institution, und wo überschneiden sich ihre Zuständigkeiten?

3. Welche der 24 PFMI-Prinzipien sind für ein RTGS-System besonders kritisch, und warum sind andere Prinzipien (z.B. für Margin und CCP-Default-Management) für RTGS nicht oder kaum relevant?

4. Das BIS Innovation Hub führt Wholesale-CBDC-Experimente durch. In welchem Verhältnis stehen diese Experimente zur normativen CPMI-Arbeit, und wie könnte ein positives CBDC-Experiment die PFMI-Prinzipien in Zukunft beeinflussen?

5. Warum hat CPMI seinen Namen 2014 von CPSS in CPMI geändert, und was sagt diese Umbenennung über die Evolution des Überwachungsbereichs aus? Welche Infrastrukturen sind neu in den Fokus gerückt?
