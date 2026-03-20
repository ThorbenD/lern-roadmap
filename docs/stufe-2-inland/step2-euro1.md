---
title: "STEP2 und EURO1 (EBA Clearing)"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EBA Clearing: STEP2 System Documentation"
  - "EBA Clearing: EURO1 Rulebook"
  - "EBA Clearing: RT1 Service Description"
verwandte_themen:
  - "emz-bundesbank.md"
  - "../stufe-1-fundamentals/gross-vs-net-settlement.md"
  - "../stufe-3-europa/target2-vertieft.md"
---

# STEP2 und EURO1 (EBA Clearing)

## Lernziel

> - EBA Clearing als privatrechtliche Organisation (nicht die EU-Behörde EBA) korrekt einordnen.
> - STEP2 (Massenzahlungen), EURO1 (Großbeträge) und RT1 (Instant) als drei verschiedene EBA-Clearing-Services unterscheiden.
> - Das multilaterale Netting-Prinzip von EURO1 mit End-of-Day-Settlement via TARGET2 erklären.
> - Das Zusammenspiel STEP2 (Clearing) + TARGET2 (Settlement) beschreiben können.

## Einordnung

EBA Clearing ist Europas wichtigstes privatrechtliches Clearinghaus für SEPA-Zahlungen. Achtung: EBA Clearing und die EU-Behörde EBA (European Banking Authority) sind vollständig verschiedene Organisationen mit ähnlich klingendem Namen — eine häufige Verwechslung in der Praxis.

## Inhalt

### Was ist EBA Clearing?

**EBA Clearing** (vollständiger Name: EBA CLEARING S.A.S. à capital variable) ist ein privatrechtliches Unternehmen mit Sitz in Paris, das sich im Eigentum seiner Mitgliedsbanken befindet. Nicht zu verwechseln mit:
- **EBA (European Banking Authority):** EU-Regulierungsbehörde in Paris — völlig andere Institution!
- **EBA Clearing:** Privatrechtliches Clearinghaus, betrieben von Banken für Banken

**Gründung:** 1998 von großen europäischen Banken, ursprünglich als Euro-Großbetragszahlungssystem (EURO1) konzipiert.

**Eigentümerstruktur:** Ca. 50 europäische Großbanken als Eigentümer und Nutzer.

**Drei Services:**
1. **EURO1:** Multilaterales Netting für Großbetragszahlungen (seit 1999)
2. **STEP2:** Pan-europäischer ACH für Massenzahlungen/SEPA (seit 2003)
3. **RT1:** Echtzeit-Clearing für SCT Inst. (seit 2017)

### STEP2 — Pan-European ACH

**Funktion:** STEP2 ist das führende pan-europäische Automated Clearing House (ACH) für SEPA-Massenzahlungen (SCT und SDD).

**Merkmale:**
- Verarbeitet **Millionen von Transaktionen täglich** für Banken aus dem gesamten SEPA-Raum
- Mehrere Verarbeitungszyklen pro Tag (Intraday-Clearing)
- Multilaterales Netting — Settlement-Positionen deutlich kleiner als Brutto-Volumen
- Settlement der Nettopositionen via **TARGET2/T2** am Ende jedes Zyklus
- Teilnehmer: Direkte Teilnehmer und indirekte Teilnehmer (via Sponsors)

**Teilnahme:**
- **Direkte Teilnehmer:** Banken mit direkter technischer Verbindung zu STEP2 (ca. 60–70 direkte Teilnehmer)
- **Indirekte Teilnehmer:** Banken, die über einen direkten Teilnehmer teilnehmen (Sponsored Participants)
- **Reachable Parties:** Banken, die als Empfänger über einen Teilnehmer erreichbar sind, aber selbst keine Direktteilnehmer

**Verbindung zu Bundesbank:**
Die Deutsche Bundesbank bietet deutschen Banken einen Gateway-Dienst zu STEP2 an — kleinere Institute können über die Bundesbank SEPA-Zahlungen an STEP2 liefern.

**Intraday-Clearing-Zyklen:**
STEP2 verarbeitet in mehreren Zyklen über den Tag. Nach jedem Zyklus werden Nettopositionen berechnet und an TARGET2 gemeldet. Die Häufigkeit der Zyklen ist gestiegen, um Intraday-Liquidität zu reduzieren.

### EURO1 — Großbetragszahlungen mit Netting

**Funktion:** EURO1 ist ein Netto-Settlement-System für Euro-Großbetragszahlungen.

**Besonderheiten:**
- **Teilnehmer:** Ca. 50 große Banken (Direkte Teilnehmer); über 60 Banken insgesamt
- **Multilaterales Netting:** Alle EURO1-Transaktionen werden gegeneinander verrechnet
- **End-of-Day-Settlement:** Um 16:00 Uhr MEZ werden Nettopositionen an TARGET2 gemeldet, Settlement via TARGET2 in Zentralbankgeld
- **Bilaterale Limits:** Jede Bank setzt für jede andere Bank ein bilaterales Credit Limit — Risikobegrenzung
- **Kein Unwind-Verfahren:** Bei Ausfall eines Teilnehmers kein Auflösen aller Transaktionen; Loss-Sharing-Mechanismus

**Netting-Effizienz:**
Durch multilaterales Netting in EURO1 wird der tägliche Liquiditätsbedarf um typisch 95% reduziert:
- Brutto-Transaktionsvolumen: z.B. 200 Milliarden EUR/Tag
- Netto-Settlement-Betrag: ca. 10 Milliarden EUR/Tag

**EURO1-Sicherheitsmechanismus:**
Jeder EURO1-Teilnehmer hält Collateral bei der EZB. Im Ausfall eines Teilnehmers wird dieses Collateral zur Abdeckung der offenen Position eingesetzt.

### RT1 — Instant Clearing

**Funktion:** RT1 ist der EBA-Clearing-Service für SEPA Instant Credit Transfer (SCT Inst.), 24/7/365.

**Merkmale:**
- Verarbeitung in Echtzeit (< 10 Sekunden)
- Bilaterales Settlement auf privaten RT1-Büchern
- Netto-Settlement-Positionen werden periodisch via TIPS/TARGET2 in Zentralbankgeld ausgeglichen
- Interoperabilität mit TIPS (EZB): Zahlungen zwischen RT1- und TIPS-Teilnehmern möglich

**Unterschied RT1 vs. TIPS:**
| Aspekt | RT1 (EBA Clearing) | TIPS (EZB) |
|---|---|---|
| Betreiber | Privat (EBA Clearing) | EZB/Eurosystem |
| Settlement | Privates Buch → Periodic Net | Zentralbankgeld (DCA), sofort |
| Finalitätsgarantie | Vertragliche Garantie | Rechtlich gesichert (Zentralbankgeld) |

### Zusammenspiel STEP2 (Clearing) + TARGET2 (Settlement)

Das ist das Grundprinzip aller europäischen Massenzahlungen:
1. **Clearing in STEP2:** Zahlungen werden gesammelt, validiert, geroutet, Nettopositionen berechnet
2. **Settlement in TARGET2/T2:** Nettopositionen werden in Zentralbankgeld auf den PM-Accounts der Banken gebucht
3. **Finalität:** Erst mit der Buchung in TARGET2 sind die Zahlungen final

```
Kundenzahlung → Bank → STEP2 (Clearing) → TARGET2 (Settlement) = Final
```

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BA as Bank A (EURO1)
    participant BB as Bank B (EURO1)
    participant BC as Bank C (EURO1)
    participant EURO1 as EURO1 (EBA Clearing)
    participant TARGET2 as TARGET2/T2

    Note over BA,BC: Laufend: Zahlungsaustausch

    BA->>EURO1: Zahlung an B: 500 Mio.
    BB->>EURO1: Zahlung an C: 300 Mio.
    BC->>EURO1: Zahlung an A: 400 Mio.
    BA->>EURO1: Zahlung an C: 100 Mio.

    Note over EURO1: End-of-Day ~16:00 Uhr MEZ<br/>Multilaterales Netting:<br/>A: -200 Mio netto<br/>B: +200 Mio netto<br/>C: 0

    EURO1->>TARGET2: Netto-Settlement-Instruktionen

    TARGET2->>BA: PM-Account -200 Mio. (Belastung)
    TARGET2->>BB: PM-Account +200 Mio. (Gutschrift)

    Note over TARGET2: FINAL in Zentralbankgeld
```

## Häufige Missverständnisse

**1. "EBA Clearing ist die Regulierungsbehörde EBA"**
Vollständig falsch. EBA (European Banking Authority) ist eine EU-Regulierungsbehörde. EBA Clearing ist eine privatrechtliche Gesellschaft der europäischen Banken. Gleicher Namensbeginn, völlig verschiedene Institutionen.

**2. "EURO1 ist ein RTGS-System"**
EURO1 ist ein DNS-System (Deferred Net Settlement) mit multilateralem Netting und End-of-Day-Settlement. Das Settlement selbst erfolgt via TARGET2 in Zentralbankgeld, aber EURO1 selbst ist kein RTGS.

**3. "Alle SEPA-Zahlungen laufen über STEP2"**
Es gibt weitere SEPA-Clearing-Systeme: STET (Frankreich), Equens (Niederlande), SIBS (Portugal) etc. STEP2 ist das größte pan-europäische System, aber nicht das einzige.

**4. "RT1 settelt sofort in Zentralbankgeld wie TIPS"**
RT1 settelt auf privaten Büchern und gleicht Nettopositionen periodisch via TIPS/TARGET2 aus. TIPS settelt jede Transaktion sofort in Zentralbankgeld. RT1 bietet daher keine sofortige Zentralbankgeld-Finalität.

## Querverweise

- Voraussetzung: [EMZ der Bundesbank](emz-bundesbank.md), [Gross vs. Net Settlement](../stufe-1-fundamentals/gross-vs-net-settlement.md)
- Vertiefung: [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md), [TIPS und Instant Settlement](../stufe-3-europa/tips-instant-settlement.md)
- Verwandte Themen: [SEPA Instant Credit Transfer](sepa-instant-credit-transfer.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EBA Clearing: STEP2](https://www.ebaclearing.eu/services/step2/) | Offizielle Service-Seite | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: EURO1](https://www.ebaclearing.eu/services/euro1/) | Offizielle Service-Seite | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: RT1](https://www.ebaclearing.eu/services/rt1/) | Offizielle Service-Seite | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen EBA (European Banking Authority) und EBA Clearing?
2. Beschreiben Sie den Unterschied zwischen STEP2 (Massenzahlungen) und EURO1 (Großbeträge).
3. Wie funktioniert das multilaterale Netting in EURO1, und welche Liquiditätsersparnisse entstehen?
4. Was ist der Unterschied zwischen RT1 und TIPS hinsichtlich Settlement-Finalität?
5. Beschreiben Sie den Ablauf einer Kundenzahlung von Clearing (STEP2) bis Settlement (TARGET2).
