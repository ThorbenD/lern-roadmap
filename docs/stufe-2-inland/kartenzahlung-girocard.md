---
title: "Kartenzahlung und Girocard"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Deutsche Kreditwirtschaft: Girocard-Spezifikationen"
  - "EU-Verordnung 2015/751 (Interchange-Regulierung)"
  - "EMVCo: EMV Contactless Specifications"
verwandte_themen:
  - "../stufe-1-fundamentals/clearing-vs-settlement.md"
  - "sepa-instant-credit-transfer.md"
  - "../stufe-7-experten/kartenorganisationen-interchange.md"
---

# Kartenzahlung und Girocard

## Lernziel

> - Das Vier-Parteien-Modell im Kartenzahlungsverkehr vollständig erklären können.
> - Den technischen Ablauf einer Online-Kartenautoriserung beschreiben.
> - Interchange Fee und Merchant Service Charge (MSC) voneinander abgrenzen und die EU-Regulierung einordnen.
> - Das deutsche Girocard-System und seine Besonderheiten kennen.

## Einordnung

Kartenzahlungen sind in Deutschland das am zweithäufigsten genutzte Zahlungsinstrument nach Bargeld. Die Girocard ist das dominante Debit-Instrument. Das Vier-Parteien-Modell mit Interchange-Fees ist ein zentrales Konzept, das von EU-Regulierung beeinflusst wird.

## Inhalt

### Das Vier-Parteien-Modell

Das Kartenzahlungssystem ist als Vier-Parteien-Modell (auch: Vier-Parteien-Schema) organisiert:

**1. Karteninhaber (Verbraucher):**
- Besitzt die Karte, die von der Issuing Bank ausgestellt wurde
- Initiiert die Zahlung am Terminal

**2. Issuing Bank (Kartenherausgeber):**
- Gibt die Karte an den Karteninhaber aus
- Autorisiert Transaktionen (prüft Deckung, Betrugsverdacht)
- Trägt das Kreditrisiko (bei Kreditkarten)
- Zahlt Interchange Fee an die Acquiring Bank (oder umgekehrt, je nach Modell)

**3. Acquiring Bank (Acquirer):**
- Stellt dem Händler das Terminal bereit
- Verarbeitet Kartentransaktionen für den Händler
- Zahlt dem Händler den Betrag abzüglich MSC
- Verbindet Händler mit dem Kartennetzwerk

**4. Kartennetzwerk (Scheme):**
- Visa, Mastercard, Girocard-Scheme (Deutsche Kreditwirtschaft)
- Setzt Regeln und Standards
- Stellt die technische Infrastruktur für Autorisierungs-Routing bereit
- Erhebt Scheme-Gebühren

**Geldfluss:**
```
Karteninhaber zahlt 100 EUR
→ Händler erhält 100 - MSC (z.B. 100 - 0,8 EUR = 99,20 EUR)
→ Acquirer behält: Acquirer-Marge (z.B. 0,1 EUR)
→ Scheme erhält: Scheme-Gebühr (z.B. 0,05 EUR)
→ Issuer erhält: Interchange Fee (z.B. 0,65 EUR)
```

### Die Girocard — Deutsches Debit-System

**Was ist die Girocard?**
Die Girocard (früher: electronic cash, umgangssprachlich "EC-Karte") ist das deutsches Debit-Zahlungssystem. Betrieben von der Deutschen Kreditwirtschaft (DK) als eigenständiges System.

**Merkmale:**
- **PIN-basiert:** Jede Transaktion erfordert PIN-Eingabe (außer kontaktlos bis 50 EUR)
- **Online-Autorisierung:** Nahezu immer Online-Abfrage beim Issuer
- **Debit:** Kontobelastung innerhalb von max. 2 Bankarbeitstagen
- **Kein Kreditrisiko:** Da Debit, keine offene Kreditposition

**girogo — kontaktloses Bezahlen:**
girogo ist der Kontaktlos-Standard der Girocard (NFC, 13,56 MHz). Seit 2012 schrittweise eingeführt. Bis 50 EUR ohne PIN-Eingabe. Verbreitung: Heute ist nahezu jede Girocard NFC-fähig.

**Co-Badge-Karten:**
Viele Girokarten sind als Co-Badge-Karten ausgestellt: Girocard auf der einen Seite, Maestro oder V-Pay (Visa-Debit-Marke) auf der anderen. Dies ermöglicht internationale Nutzung, wo Girocard nicht akzeptiert wird.

### Online vs. Offline-Autorisierung

**Online-Autorisierung:**
Kommunikation mit der Issuing Bank in Echtzeit während der Transaktion:
1. Terminal sendet Autorisierungsanfrage an Acquirer
2. Acquirer leitet weiter an Issuer via Kartennetzwerk
3. Issuer prüft: Deckung, PIN-Korrektheit, Sperrlisten, Betrugsverdacht
4. Issuer sendet Autorisierungsantwort (Approval oder Decline)
5. Gesamtdauer: typisch < 3 Sekunden

**Offline-Autorisierung:**
Nur auf Basis der im Chip gespeicherten Informationen, ohne Verbindung zur Issuing Bank:
- Girocard: quasi nie offline (Pflicht zur Online-Autorisierung)
- EMV-Kreditkarten: können offline bis zu Limit-Werten autorisieren
- Risiken: Karte könnte gesperrt sein, Deckung unbekannt

### Interchange Fee und Merchant Service Charge

**Interchange Fee:**
Eine Gebühr, die die Acquiring Bank an die Issuing Bank zahlt. Wirtschaftliche Begründung: Der Issuer trägt das Kreditrisiko und fördert die Kartenakzeptanz.

**EU-Regulierung (EU 2015/751):**
Die EU-Interbankenentgelt-Verordnung begrenzt Interchange Fees:
- **Debit-Transaktionen:** max. 0,2% des Transaktionsbetrags
- **Kredit-Transaktionen:** max. 0,3% des Transaktionsbetrags
- **Ausnahmen:** Commercial Cards (keine Caps), bestimmte Three-Party-Systeme

**Merchant Service Charge (MSC):**
Was der Händler seiner Acquiring Bank zahlt:
```
MSC = Interchange Fee + Scheme-Gebühren + Acquirer-Marge
```
Typisch für Debit in Deutschland: 0,3–0,8% (je nach Händler-Verhandlungsposition und Transaktionsgröße).

**Girocard-Besonderheit:**
Die Girocard fällt nicht unter die EU-Interchange-Verordnung (nur für internationale Kartensysteme wie Visa/Mastercard). Die DK setzt eigene Interchange-Regeln.

### Chargeback-Recht

**Chargeback:** Das Recht des Karteninhabers, eine Transaktion rückgängig zu machen, wenn:
- Die Ware nicht geliefert wurde
- Die Transaktion betrügerisch war
- Der Händler insolvent ist und Geld vorausgezahlt wurde
- Doppelbelastung vorliegt

**Prozess:**
1. Karteninhaber beantragt Chargeback bei Issuing Bank
2. Issuing Bank belastet Acquiring Bank rück
3. Acquiring Bank belastet Händler
4. Händler kann Einspruch einlegen (2nd Presentment)
5. Wenn Händler verliert: endgültige Belastung

**Fristen:** Je nach Kartennetzwerk und Chargebackgrund: typisch 60–120 Tage nach Transaktionsdatum.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant KI as Karteninhaber
    participant T as Terminal (Händler)
    participant ACQ as Acquirer
    participant VS as Kartennetzwerk (z.B. Girocard/Visa)
    participant ISS as Issuing Bank

    KI->>T: Karte einführen/auflegen + PIN eingeben
    T->>ACQ: Autorisierungsanfrage (ISO 8583)
    Note over T,ACQ: Betrag, Karten-Token/PAN, Terminal-ID

    ACQ->>VS: Routing via Kartennetzwerk
    VS->>ISS: Autorisierungsanfrage

    Note over ISS: Prüfung:<br/>Deckung, PIN, Sperrliste,<br/>Betrugsmuster

    ISS-->>VS: Autorisierungsantwort (Approval/Decline)
    VS-->>ACQ: Weitergeleitet
    ACQ-->>T: Approval Code

    T->>KI: "Zahlung akzeptiert" / Beleg

    Note over ACQ,ISS: Ende des Tages: Clearing & Settlement<br/>Interchange Fee-Verrechnung
```

## Häufige Missverständnisse

**1. "EC-Karte und Girocard sind verschiedene Dinge"**
EC-Karte ist der umgangssprachliche (veraltete) Name für die Girocard. "EC" stand für "electronic cash" — das Clearingsystem für PIN-basierte Kartenzahlungen. Heute offiziell: Girocard.

**2. "Der Händler zahlt nur die Interchange Fee"**
Der Händler zahlt die MSC (Merchant Service Charge) — diese enthält Interchange + Scheme-Gebühren + Acquirer-Marge. Die Interchange Fee ist nur eine Komponente, der Händler hat mit dem Acquirer nicht direkt mit dem Issuer zu tun.

**3. "Die EU-Interchange-Caps gelten für alle Karten"**
Die Caps (0,2% Debit, 0,3% Credit) gelten nur für regulierte Consumer-Karten von Visa und Mastercard. Commercial Cards (Firmenkarten) sind ausgenommen. Die Girocard hat eigene Regelungen.

**4. "Girocard kann in jedem Land verwendet werden"**
Die Girocard ist primär ein deutsches Inlandssystem. Für internationale Nutzung ist ein Co-Badge (Maestro, V-Pay) notwendig. Reisende mit reiner Girocard (ohne Co-Badge) haben im Ausland keine Kartenzahlungsmöglichkeit.

## Querverweise

- Voraussetzung: [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [Kartenorganisationen und Interchange](../stufe-7-experten/kartenorganisationen-interchange.md), [Wallet-Systeme](../stufe-6-modern/wallet-systeme.md)
- Verwandte Themen: [SEPA Instant Credit Transfer](sepa-instant-credit-transfer.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU 2015/751 — Interchange-Verordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015R0751) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [Deutsche Kreditwirtschaft: Girocard](https://die-dk.de/zahlungsverkehr/girocard/) | Branchenstandard | ⭐⭐⭐⭐⭐ |
| [EMVCo: EMV Contactless Specifications](https://www.emvco.com/emv-technologies/contactless/) | Technischer Standard | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Zahlungsverhalten in Deutschland](https://www.bundesbank.de/de/publikationen/studien/zahlungsverhalten-in-deutschland) | Statistik | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Nennen Sie die vier Parteien im Kartenzahlungsmodell und beschreiben Sie die Rolle jeder Partei.
2. Was ist der Unterschied zwischen Interchange Fee und Merchant Service Charge (MSC)?
3. Welche Obergrenzen setzt die EU-Interchange-Verordnung 2015/751 für Debit- und Kreditkartentransaktionen?
4. Was ist ein Chargeback und unter welchen Umständen kann ein Karteninhaber ihn geltend machen?
5. Warum ist die Girocard nicht im Ausland einsetzbar, und wie wird dieses Problem gelöst?
