---
title: "Gross vs. Net Settlement"
stufe: 1
kategorie: "Grundlagen Zahlungsinfrastruktur"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - RTGS (Real-Time Gross Settlement) und DNS (Deferred Net Settlement) in Funktionsweise, Vor- und Nachteilen vergleichen können.
> - Das Konzept des bilateralen und multilateralen Nettings erklären und quantitativ bewerten.
> - Das systemische Risiko bei DNS-Systemen durch Teilnehmerausfall beschreiben.
> - Hybridmodelle (RTGS mit Offsetting-Algorithmen) wie TARGET2 erläutern.

## Einordnung

Die Entscheidung zwischen Gross Settlement und Net Settlement ist eine der fundamentalsten Design-Entscheidungen beim Aufbau eines Zahlungssystems. Sie bestimmt den Trade-off zwischen Liquiditätseffizienz und Settlement-Sicherheit. Moderne Systeme versuchen, die Vorteile beider Ansätze durch Hybridmodelle zu kombinieren.

## Inhalt

### Real-Time Gross Settlement (RTGS)

**Funktionsprinzip:**
Bei RTGS wird jede Zahlung **sofort, einzeln und in voller Höhe (brutto)** in Zentralbankgeld abgewickelt. Es findet keine Verrechnung statt.

**Ablauf:**
1. Bank A sendet Zahlungsauftrag
2. RTGS-System prüft: Hat Bank A ausreichend Zentralbankgeld auf ihrem Konto?
3. Wenn Ja: sofortige Buchung (Belastung Bank A, Gutschrift Bank B)
4. Wenn Nein: Zahlung kommt in die Warteschlange (Queue)

**Vorteile:**
- **Settlement-Finalität sofort:** Keine Zeitlücke zwischen Clearing und Settlement
- **Kein systemisches Netting-Risiko:** Ausfall eines Teilnehmers betrifft nur seine eigenen Zahlungen
- **Transparenz:** Jede Zahlung individuell nachvollziehbar

**Nachteile:**
- **Hoher Liquiditätsbedarf:** Jede Zahlung braucht volle Deckung in Zentralbankgeld
- **Innertageskredite notwendig:** Banken müssen ausreichend Zentralbankgeld vorhalten oder sich innertagskredit beschaffen
- **Kosten:** Zentralbankgeld hat Opportunitätskosten

**RTGS-Systeme weltweit:** TARGET2/T2 (Euro), Fedwire (USD), CHAPS (GBP), CIPS (CNY)

### Deferred Net Settlement (DNS)

**Funktionsprinzip:**
Bei DNS werden Zahlungen über einen Zeitraum gesammelt, auf Nettopositionen verdichtet, und erst zu einem oder mehreren Settlementzeitpunkten (z.B. am Ende des Tages) abgewickelt.

**Ablauf:**
1. Bank A und Bank B tauschen Zahlungsaufträge aus (Clearing)
2. Am Ende des Tages: Berechnung der Nettopositionen
3. Netto-Zahler transferieren Zentralbankgeld an Netto-Empfänger (via RTGS)

**Vorteile:**
- **Liquiditätsersparnis:** Bis zu 95% weniger Zentralbankgeld erforderlich
- **Effizienz:** Massenzahlungen können mit minimaler Liquidität verarbeitet werden

**Nachteile:**
- **Systemisches Risiko:** Bei Ausfall eines Teilnehmers müssen dessen Nettopositionen ausgerollt werden → Domino-Effekt
- **Keine sofortige Finalität:** Settlement erst am Tagesende oder zu bestimmten Zyklen

**DNS-Systeme:** EURO1 (EBA Clearing, Großbeträge mit End-of-Day-Settlement via TARGET2)

### Bilateral vs. Multilateral Netting

**Bilaterales Netting:**
Verrechnung zwischen jeweils zwei Banken. Bank A und Bank B verrechnen gegenseitige Zahlungen bilateral.

Beispiel:
- Bank A → Bank B: 100 EUR
- Bank B → Bank A: 70 EUR
- Nettobetrag: Bank A zahlt Bank B netto 30 EUR

**Multilaterales Netting:**
Alle Teilnehmer eines Systems verrechnen gemeinsam. Ein zentrales Clearinghaus berechnet die Nettoposition jedes Teilnehmers gegenüber **allen anderen** Teilnehmern zusammen.

Beispiel (5 Banken):
- Brutto-Zahlungsvolumen: 1 Milliarde EUR
- Nach multilateralem Netting: Nur 50-100 Millionen EUR müssen in Zentralbankgeld setteln
- **Liquiditätsersparnis: 90-95%**

**Central Counterparty (CCP):**
Beim Clearing über eine CCP tritt die Clearingstelle als Käufer gegenüber jedem Verkäufer und als Verkäufer gegenüber jedem Käufer auf. Vorteile: Anonymität, einheitliches Gegenparteirisiko, Nettingeffizienz. Im Zahlungsverkehr weniger verbreitet als im Wertpapierbereich.

### Systemisches Risiko bei DNS — Teilnehmerausfall

DNS-Systeme haben eine strukturelle Schwachstelle: **Was passiert, wenn ein Teilnehmer mit großer Nettoposition ausfällt?**

**Auflösungsmethoden bei Ausfall:**
1. **Ausroll-Verfahren (Unwind):** Alle Transaktionen des ausgefallenen Teilnehmers werden aus dem System entfernt, Nettopositionen aller anderen Teilnehmer neu berechnet. Dies kann zu Kettenwirkungen führen.
2. **Loss-Sharing-Vereinbarung:** Verbleibende Teilnehmer tragen den Ausfall anteilmäßig.
3. **Prefunding/Collateral:** Teilnehmer hinterlegen Sicherheiten, die im Ausfall eingesetzt werden.

**EURO1-Schutzmaßnahmen:**
- Bilaterale Nettinglinien (Credit Limits) begrenzen das maximale Risiko gegenüber einem einzelnen Counterpart
- EURO1 hat kein Unwind-Verfahren — Loss-Sharing ist geregelt

### Hybridmodelle — Das Beste beider Welten

Moderne RTGS-Systeme wie TARGET2/T2 nutzen **Offsetting-Algorithmen**, die die Liquiditätseffizienz von Netting-Systemen im RTGS-Kontext ermöglichen:

**TARGET2 Algorithmen 1–6 (vereinfacht):**

| Algorithmus | Beschreibung |
|---|---|
| Algo 1 | Reguläre FIFO-Verarbeitung (kein Bypass) |
| Algo 2 | Bilateral Offsetting: Wenn Bank A auf B wartet und B auf A wartet, werden beide Zahlungen gleichzeitig verarbeitet |
| Algo 3 | Partial Settlement (anteilige Verarbeitung wenn keine volle Deckung) |
| Algo 4 | Multilateral Offsetting über mehrere Banken |
| Algo 5 | Erweitert multilateraler Offset mit Optimierung |
| Algo 6 | Gridlock Resolution: Auflösung zirkulärer Abhängigkeiten |

**Effekt:** Durch diese Algorithmen kann TARGET2 mit deutlich weniger Zentralbankgeld auskommen als ein "reines" RTGS ohne Offsetting — bei gleichzeitiger sofortiger Settlement-Finalität.

## Ablauf / Prozess

```mermaid
graph LR
    subgraph RTGS
        R_BA[Bank A: 1 Mrd] -->|100 Mio sofort| R_BB[Bank B]
        R_BB -->|80 Mio sofort| R_BA
        R_BB -->|50 Mio sofort| R_BC[Bank C]
        R_BC -->|120 Mio sofort| R_BA
        Note_R[Liquiditätsbedarf:<br/>350 Mio ZBG gesamt]
    end

    subgraph DNS_Netting
        D_CL[Clearinghaus] -->|Netting| D_NET[Nettopositionen]
        D_NET -->|A zahlt B: 20 Mio netto| D_SET[Settlement via RTGS]
        D_NET -->|C zahlt A: 70 Mio netto| D_SET
        Note_D[Liquiditätsbedarf:<br/>90 Mio ZBG = 74% Ersparnis!]
    end

    style Note_R fill:#FFE5B4
    style Note_D fill:#90EE90
```

## Häufige Missverständnisse

**1. "RTGS ist immer besser als DNS"**
Es kommt auf den Anwendungsfall an. Massenzahlungssysteme (Millionen Transaktionen täglich) mit kleinen Beträgen sind mit DNS deutlich effizienter. Großbetragssysteme nutzen RTGS für sofortige Finalität.

**2. "Bei DNS findet kein Settlement statt"**
Bei DNS findet Settlement statt — nur zeitlich verzögert (deferred). Das Settlement am Tagesende erfolgt dann in Zentralbankgeld via RTGS. DNS bezeichnet den Clearing-Prozess, nicht die Abwesenheit von Settlement.

**3. "95% Liquiditätsersparnis durch Netting bedeutet 95% geringeres Risiko"**
Das Gegenteil ist teilweise wahr: Durch Netting konzentriert sich das Risiko auf wenige verbleibende Nettopositionen. Ein Ausfall eines großen Netto-Zahlers kann erhebliche Auswirkungen haben.

**4. "TARGET2-Algorithmen machen TARGET2 zu einem DNS-System"**
TARGET2 bleibt ein RTGS-System — jede Settlement-Buchung ist sofort final. Die Algorithmen optimieren die Reihenfolge und ermöglichen gleichzeitige Verarbeitung, aber es gibt kein Netting von Verbindlichkeiten.

## Querverweise

- Voraussetzung: [Clearing vs. Settlement](clearing-vs-settlement.md)
- Vertiefung: [RTGS-Grundlagen](rtgs-grundlagen.md), [Gridlock Resolution](../stufe-7-experten/gridlock-resolution.md)
- Verwandte Themen: [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md), [STEP2 und EURO1](../stufe-2-inland/step2-euro1.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Real-time gross settlement systems (1997)](https://www.bis.org/cpmi/publ/d22.htm) | BIS Grundlagenpapier | ⭐⭐⭐⭐⭐ |
| [EZB: TARGET2 UDFS (User Detailed Functional Specifications)](https://www.ecb.europa.eu/paym/target/t2/html/index.en.html) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: EURO1 Rulebook](https://www.ebaclearing.eu/services/euro1/) | System-Dokumentation | ⭐⭐⭐⭐⭐ |
| [Summers: The Payment System (2012)](https://www.federalreserve.gov/pubs/feds/) | Lehrbuch | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erklären Sie den fundamentalen Unterschied zwischen RTGS und DNS in Bezug auf Liquiditätsbedarf und Settlement-Timing.
2. Berechnen Sie die Liquiditätsersparnis für folgendes Szenario: 5 Banken haben jeweils 100 Mio. EUR gegenseitige Forderungen. Wie viel Zentralbankgeld braucht man (a) bei RTGS und (b) bei multilateralem Netting?
3. Was passiert in einem DNS-System, wenn der größte Netto-Zahler am Settlement-Tag ausfällt?
4. Was ist der Unterschied zwischen bilateralem und multilateralem Netting?
5. Warum ist TARGET2 trotz seiner Offsetting-Algorithmen (Algo 1–6) immer noch ein RTGS-System?
