---
title: "TIPS — TARGET Instant Payment Settlement"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EZB: TIPS User Detailed Functional Specifications"
  - "EZB: TIPS Annual Report"
  - "EU 2024/886 — Instant Payments Regulation"
verwandte_themen:
  - "target2-vertieft.md"
  - "../stufe-2-inland/sepa-instant-credit-transfer.md"
  - "../stufe-2-inland/step2-euro1.md"
---

# TIPS — TARGET Instant Payment Settlement

## Lernziel

> - TIPS als EZB-betriebene Instant-Settlement-Infrastruktur in Zentralbankgeld erläutern können.
> - Das Konzept der Dedicated Cash Accounts (DCA) und ihre Funktion erklären.
> - Teilnehmertypen (Direct, Reachable Parties) und Zugangsmodelle kennen.
> - Die Interoperabilität zwischen TIPS und RT1 (EBA Clearing) beschreiben.

## Einordnung

TIPS ist die Antwort des Eurosystems auf den Bedarf nach sofortigem Settlement von Instant Payments in Zentralbankgeld. Seit November 2018 in Betrieb, bildet TIPS zusammen mit RT1 (EBA Clearing) die duale Infrastruktur für SCT Inst. in Europa. Die EZB betreibt TIPS als Teil des T2-Ökosystems.

## Inhalt

### Was ist TIPS?

**TIPS (TARGET Instant Payment Settlement)** ist ein Service der EZB/Eurosystems für:
- **Sofortiges Settlement** von SEPA Instant Credit Transfer (SCT Inst.)
- **In Zentralbankgeld** (auf Dedicated Cash Accounts)
- **24 Stunden, 7 Tage, 365 Tage** — ohne Unterbrechung
- **Keine Betragsbegrenzung** durch TIPS selbst (EPC-Rulebook: 100.000 EUR)
- **Endgültige Finalität** sofort (Zentralbankgeld = höchste Sicherheit)

**Gründung:** November 2018
**Betreiber:** EZB im Auftrag des Eurosystems
**Einbindung:** Teil des T2-Ökosystems seit März 2023

### Dedicated Cash Accounts (DCA)

Das Herzstück von TIPS ist das **Dedicated Cash Account (DCA)**:

**Was ist ein DCA?**
Ein DCA ist ein spezielles Konto bei TIPS, das von dem normalen PM-Account (Payments Module Account) in T2 **getrennt** ist:
- Enthält **reservierte Zentralbankgeld-Guthaben** für Instant Payments
- Beträge auf dem DCA können nicht für andere T2-Zahlungen verwendet werden
- Umgekehrt: PM-Account-Gelder können nicht automatisch für Instant Payments verwendet werden

**Warum separates DCA?**
TIPS muss 24/7 funktionieren, auch wenn das normale T2 (PM) zwischen 19:00 und 6:45 Uhr geschlossen ist. Das DCA stellt sicher, dass immer liquide Mittel für Instant Payments verfügbar sind.

**Liquidity Transfer:**
Banken können Geld zwischen PM-Account und DCA transferieren — aber nur zu TIPS-Öffnungszeiten des PM. Für 24/7-Betrieb stellen Banken vorab ausreichend Liquidität auf dem DCA bereit.

### Teilnehmertypen in TIPS

**Participant (Direktteilnehmer):**
- Hält eigenes DCA bei TIPS
- Kann Zahlungen direkt initiieren und empfangen
- Muss T2-Direktteilnehmer sein oder über eine NZB an T2 angebunden sein
- Technische Anforderungen: SWIFT-Verbindung oder Rest API

**Reachable Party:**
- Hat kein eigenes DCA
- Ist über einen Participant (Sponsor) erreichbar
- Kann Zahlungen empfangen, aber nicht direkt initiieren
- Typisch: Kleinere Banken und Sparkassen

**Instructing Party:**
- Eine Drittpartei, die im Namen eines Participant agiert
- Typisch: Technische Dienstleister oder Verarbeitungsbanken

### Mandatory Reachability seit 2021

**EZB-Beschluss 2021:**
Alle SCT Inst.-fähigen Banken müssen via TIPS **oder** RT1 erreichbar sein. Es reicht nicht, bilaterale Vereinbarungen mit einzelnen Banken zu haben.

**Hintergrund:**
Ohne diese Pflicht wäre das Instant-Payment-Netzwerk fragmentiert — nicht jede Bank hätte jede andere Bank erreicht. Mandatory Reachability stellt sicher, dass jede SCT Inst.-Zahlung prinzipiell an jede Empfänger-IBAN gesendet werden kann.

**EU-Verordnung 2024/886:**
Seit der Instant Payments Regulation ist SCT Inst. für alle Euro-Raum-PSPs verpflichtend. Damit wird die Mandatory Reachability für alle relevant.

### TIPS vs. RT1 — Unterschiede

| Aspekt | TIPS (EZB) | RT1 (EBA Clearing) |
|---|---|---|
| Betreiber | EZB/Eurosystem (öffentlich) | EBA Clearing (privat) |
| Settlement | Direkt in ZBG (sofort) | Bilaterales Buch + periodisches Net-Settlement via TIPS |
| Finalität | Sofort, rechtlich geschützt | Vertragliche Garantie |
| Governance | Öffentlich-rechtlich | Privatrechtlich |
| Kosten | EZB-Gebührenstruktur | EBA-Gebührenstruktur |
| Interoperabilität | Mit RT1 interoperabel | Mit TIPS interoperabel |

**Interoperabilität:**
Seit 2021 sind TIPS und RT1 vollständig interoperabel. Eine Bank, die nur TIPS nutzt, kann Zahlungen an Banken senden, die nur RT1 nutzen — und umgekehrt.

### TIPS-Transaktionsgebühren

Die EZB erhebt sehr niedrige Gebühren für TIPS-Transaktionen:
- **Settlement-Gebühr:** 0,0002 EUR pro Transaktion (Stand 2024)
- Ziel: TIPS soll nicht teurer sein als alternative Settlement-Optionen
- Hintergrund EU-Verordnung 2024/886: PSPs dürfen SCT Inst. nicht teurer anbieten als Standard-SCT

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant AB as Auftraggeber-Bank (TIPS-Participant)
    participant TIPS as TIPS (EZB)
    participant EB as Empfänger-Bank (TIPS-Reachable)
    participant E as Empfänger

    Note over AB: T=0: SCT Inst. Auftrag empfangen

    AB->>TIPS: pacs.008 mit UETR (T=2s)
    Note over TIPS: Validierung<br/>DCA-Deckungsprüfung AB

    TIPS->>TIPS: Settlement:<br/>DCA AB -100€<br/>DCA EB Sponsor +100€
    Note over TIPS: FINAL in Zentralbankgeld!

    TIPS->>EB: Benachrichtigung (pacs.002, T=7s)
    Note over EB: Gutschrift Kundenkonto

    EB->>AB: Positive Confirmation (T=9s)
    AB->>AB: Abschluss an Kunden (T=10s)

    Note over AB,E: Gesamtdauer < 10 Sekunden
    Note over TIPS: Sofortige Finalität in ZBG
```

## Häufige Missverständnisse

**1. "TIPS ist identisch mit TARGET2"**
TIPS ist ein separater Service innerhalb des T2-Ökosystems. Während TARGET2/T2 (PM) RTGS-Großbetragszahlungen abwickelt und nicht 24/7 offen ist, ist TIPS rund um die Uhr verfügbar und speziell für SCT Inst. konzipiert.

**2. "Jede Bank muss ein eigenes DCA bei TIPS haben"**
Nur Participants (Direktteilnehmer) brauchen ein eigenes DCA. Reachable Parties werden über einen Sponsor erreichbar gemacht und haben kein eigenes DCA.

**3. "TIPS ist in ganz Europa nutzbar"**
TIPS ist für EUR-Instant-Payments im SEPA-Raum konzipiert. Nicht-Euro-Länder können theoretisch TIPS nutzen, aber die Settlement-Währung ist EUR.

**4. "RT1 und TIPS konkurrieren — nur eine wird überleben"**
EZB und EBA Clearing haben entschieden, beide Systeme mit Interoperabilität zu erhalten. Die Wahl des Systems liegt bei den Banken; Interoperabilität stellt sicher, dass keine Fragmentierung entsteht.

## Querverweise

- Voraussetzung: [TARGET2 vertieft](target2-vertieft.md), [SEPA Instant Credit Transfer](../stufe-2-inland/sepa-instant-credit-transfer.md)
- Vertiefung: [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md)
- Verwandte Themen: [STEP2 und EURO1](../stufe-2-inland/step2-euro1.md), [EU-Sofortzahlungsverordnung](sepa-verordnung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: TIPS Dokumentation](https://www.ecb.europa.eu/paym/target/tips/html/index.en.html) | EZB-Dokumentation | ⭐⭐⭐⭐⭐ |
| [EZB: TIPS Statistics](https://www.ecb.europa.eu/paym/target/tips/html/index.en.html) | EZB-Statistiken | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist ein Dedicated Cash Account (DCA) in TIPS, und warum ist es vom PM-Account getrennt?
2. Was ist der Unterschied zwischen einem TIPS-Participant und einer Reachable Party?
3. Vergleichen Sie TIPS und RT1 hinsichtlich Betreiber, Settlement-Finalität und Governance.
4. Was bedeutet "Mandatory Reachability" und warum ist sie seit 2021 verpflichtend?
5. Warum ist TIPS 24/7 verfügbar, obwohl das normale T2-PM um 19:00 Uhr schließt?
