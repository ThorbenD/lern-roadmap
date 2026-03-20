---
title: "SEPA Instant Credit Transfer (SCT Inst.)"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EPC SCT Inst. Rulebook v1.1 (2024)"
  - "EU-Verordnung 2024/886 (Instant Payments Regulation)"
  - "EZB: TIPS (TARGET Instant Payment Settlement)"
verwandte_themen:
  - "ueberweisung-dauerauftrag.md"
  - "emz-bundesbank.md"
  - "../stufe-3-europa/tips-instant-settlement.md"
---

# SEPA Instant Credit Transfer (SCT Inst.)

## Lernziel

> - Den SCT Inst. als eigenständiges Zahlungsinstrument mit seinen technischen Anforderungen beschreiben können.
> - Die EU-Sofortzahlungsverordnung 2024/886 und ihre Pflichten für Banken kennen.
> - Die Herausforderung des Echtzeit-Sanktionsscreenings (< 10 Sekunden) einordnen können.
> - TIPS und RT1 als die beiden Settlement-Infrastrukturen für SCT Inst. unterscheiden.

## Einordnung

Der SEPA Instant Credit Transfer ist die modernste Entwicklung im europäischen Massenzahlungsverkehr. Seit der EU-Sofortzahlungsverordnung 2024/886 ist die Erreichbarkeit für alle Banken im Euro-Raum verpflichtend. Das 10-Sekunden-Limit bei gleichzeitiger Sanktionsprüfung stellt Banken vor erhebliche technische Herausforderungen.

## Inhalt

### Was ist der SEPA Instant Credit Transfer?

Der **SEPA Instant Credit Transfer (SCT Inst.)** ist ein Echtzeit-Überweisungsverfahren innerhalb des SEPA-Raums:
- **Ausführungszeit:** Max. 10 Sekunden von Auftragsannahme bis Gutschrift beim Empfänger
- **Verfügbarkeit:** 24 Stunden, 7 Tage, 365 Tage (keine Bankfeiertage!)
- **Betragslimit:** 100.000 EUR (EPC-Regelwerk-Stand 2024)
- **Währung:** Nur EUR
- **Finalität:** Sofortige Settlement-Finalität in Zentralbankgeld (via TIPS oder RT1)
- **Kosten:** Nach EU-Verordnung 2024/886 darf Instant nicht teurer sein als Standard-SCT

**Einführung:** EPC-Regelwerk erstmals November 2017. Erreichbarkeit zunächst freiwillig, seit EU-Verordnung 2024/886 verpflichtend.

### EU-Sofortzahlungsverordnung 2024/886

**Verordnung (EU) 2024/886** — Kernanforderungen:

**1. Pflicht zur Erreichbarkeit:**
- **Euro-Länder:** Alle PSPs müssen bis Oktober 2025 SCT Inst. anbieten (senden und empfangen).
- **Nicht-Euro-EU-Länder:** Bis Anfang 2027.

**2. Preisgleichheit (No-Surcharge-Regel):**
- Ein PSP darf SCT Inst. **nicht teurer anbieten** als Standard-SCT.
- Ziel: Kein wirtschaftlicher Anreiz gegen Instant.

**3. Sanktionsscreening — neue Methode:**
Die Verordnung schreibt vor, dass PSPs Sanktionslisten-Screening durchführen, **aber nicht pro Transaktion in Echtzeit**. Stattdessen:
- **Listen-basiertes Screening:** PSPs prüfen ihre Kundenstammdaten täglich oder bei Änderungen gegen Sanktionslisten.
- Das vorherige Modell (pro Transaktion in 10 Sekunden) wird durch vorgelagertes Kunden-Screening ersetzt.
- Dieser Ansatz löst das technische Problem: 10-Sekunden-Frist + Echtzeit-Screening war für viele Banken kaum erfüllbar.

**4. IBAN-Name-Check (Verification of Payee):**
Ab dem gleichen Zeitraum: Banken müssen prüfen, ob IBAN und Empfängername übereinstimmen, und den Zahler warnen, wenn sie nicht übereinstimmen (Schutz vor IBAN-Betrug / APP-Fraud).

### Technischer Ablauf — 10 Sekunden

**Schritt-für-Schritt (vereinfacht):**

| Zeitpunkt | Aktion |
|---|---|
| T=0s | Auftragsannahme durch Auftraggeber-Bank |
| T=0–2s | Format-Validierung, Sanktionscheck (vorgelagertes Kunden-Screening), interne Prüfungen |
| T=2–5s | Routing an Settlement-Infrastruktur (TIPS oder RT1) |
| T=5–7s | Settlement in Zentralbankgeld (TIPS) oder bilaterale Buchung (RT1) |
| T=7–9s | Benachrichtigung der Empfänger-Bank, Gutschrift auf Kundenkonto |
| T=9–10s | Positive Bestätigung an Auftraggeber-Bank |
| T=10s | Deadline — Zahlung muss wertgestellt sein |

**Was passiert wenn 10 Sekunden überschritten werden?**
Die EPC-Regelwerke sehen eine Reject-Transaktion vor. Die Auftraggeber-Bank muss dem Kunden mitteilen, dass die Zahlung nicht als Instant ausgeführt werden konnte (und kann alternativ als Standard-SCT buchen).

### TIPS und RT1 — Settlement-Infrastrukturen

**TIPS (TARGET Instant Payment Settlement):**
- Betrieben von der EZB/Eurosystem
- Settlement in **Zentralbankgeld** (DCA — Dedicated Cash Account)
- 24/7/365
- Zugang: Banken mit TIPS-DCA oder über Erreichbarkeitsvereinbarungen

**RT1 (EBA Clearing):**
- Betrieben von EBA Clearing (privat)
- Settlement auf privaten Büchern von EBA Clearing
- End-of-Day-Settlement der Nettopositionen via TIPS/TARGET2 in Zentralbankgeld
- 24/7/365

**Interoperabilität:**
TIPS und RT1 sind interoperabel — eine Bank kann via TIPS eine Zahlung an eine Bank senden, die nur RT1 nutzt. Die Infrastrukturen haben Bridging-Agreements.

**Pflicht zur Erreichbarkeit (Mandatory Reachability):**
Seit 2021 müssen alle SCT Inst.-fähigen Banken über TIPS **oder** RT1 erreichbar sein. Bilateral-Vereinbarungen (ohne CSM) reichen nicht.

### Anwendungsfälle für SCT Inst.

- **P2P-Zahlungen:** Geldüberweisungen zwischen Privatpersonen (z.B. PayPal-Äquivalent)
- **E-Commerce:** Zahlung beim Online-Kauf mit sofortiger Händlerbestätigung
- **Echtzeit-Lohnzahlungen:** Tageslohn-Zahlung in der Gig-Economy
- **Treasury-Liquiditätsmanagement:** Banken können Intraday-Liquidität flexibel steuern
- **Request-to-Pay + Instant:** Ideal für die Verbindung mit SEPA RtP

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant K as Auftraggeber
    participant AB as Auftraggeber-Bank
    participant TIPS as TIPS (EZB) / RT1 (EBA)
    participant EB as Empfänger-Bank
    participant E as Empfänger

    K->>AB: SCT Inst. Auftrag (T=0s)

    Note over AB: T=0–2s:<br/>Format-Check<br/>Sanktions-Check (Kunden-Stammdaten)<br/>Deckungsprüfung

    AB->>TIPS: pacs.008 mit UETR (T=2s)

    Note over TIPS: T=5–7s:<br/>Validierung, Settlement DCA<br/>FINAL in Zentralbankgeld

    TIPS->>EB: Benachrichtigung (T=7s)

    Note over EB: Prüfung Konto<br/>Gutschrift Konto (T=8–9s)

    EB-->>AB: Positive Bestätigung (T=9–10s)
    AB->>K: "Zahlung erfolgreich!" (T=10s)
    E->>E: Geld verfügbar!

    Note over AB,E: Gesamtdauer < 10 Sekunden
```

## Häufige Missverständnisse

**1. "Alle europäischen Banken bieten bereits SCT Inst. an"**
Seit der EU-Verordnung 2024/886 sind alle Euro-Raum-Banken verpflichtet, aber die Implementierungsfristen laufen bis Oktober 2025. Vor 2025 war SCT Inst. freiwillig, und die Erreichbarkeit war lückenhaft.

**2. "Instant Payment bedeutet, die Bank prüft Sanktionslisten in 10 Sekunden"**
Die EU-Verordnung 2024/886 hat dieses Modell geändert: Banken prüfen täglich ihre Kundenstammdaten gegen Listen. Pro Transaktion wird kein vollständiges Sanctions-Screening mehr erwartet.

**3. "SCT Inst. und reguläre SCT unterscheiden sich nur in der Geschwindigkeit"**
Es gibt weitere Unterschiede: SCT Inst. ist auf 100.000 EUR begrenzt, erfordert 24/7-Betrieb, nutzt separate Settlement-Infrastruktur (TIPS/RT1), und hat strengere Rückkopplungs-Anforderungen (10-Sekunden-Feedback).

**4. "TIPS und RT1 sind konkurrierend, nicht kompatibel"**
TIPS und RT1 sind interoperabel durch bilaterale Brückenvereinbarungen. Eine Bank kann über TIPS zahlen, auch wenn die Empfänger-Bank nur RT1 nutzt.

## Querverweise

- Voraussetzung: [SEPA-Überweisung](ueberweisung-dauerauftrag.md), [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [TIPS und Instant Settlement](../stufe-3-europa/tips-instant-settlement.md), [Sanktionsprüfung](../stufe-4-international/sanktionspruefung-azv.md)
- Verwandte Themen: [Request-to-Pay](../stufe-6-modern/request-to-pay.md), [EU-Sofortzahlungsverordnung](../stufe-3-europa/sepa-verordnung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SCT Inst. Rulebook (aktuell)](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-instant-credit-transfer-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |
| [EU 2024/886 — Instant Payments Regulation](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R0886) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [EZB: TIPS Dokumentation](https://www.ecb.europa.eu/paym/target/tips/html/index.en.html) | EZB Dokumentation | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: RT1](https://www.ebaclearing.eu/services/rt1/) | Branchendokument | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche drei Kernanforderungen stellt die EU-Verordnung 2024/886 (Instant Payments Regulation) an Banken?
2. Erklären Sie, warum die EU das Modell des transaktionalen Sanktionsscreenings (pro Zahlung in Echtzeit) durch ein listen-basiertes Kunden-Screening ersetzt hat.
3. Was ist der Unterschied zwischen TIPS und RT1 in Bezug auf Settlement-Finalität?
4. Beschreiben Sie den 10-Sekunden-Zeitplan einer SCT Inst.-Transaktion.
5. Was ist der IBAN-Name-Check (Verification of Payee) und welches Betrugsrisiko soll er adressieren?
