---
title: "Request to Pay (R2P)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EPC SEPA Request-to-Pay Rulebook v2.0 (EPC014-20)"
  - "EPC Website – SRTP Scheme Overview"
  - "Deutsche Bundesbank – Request to Pay: Erläuterungen und Marktperspektive"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./iso20022-vollmigration.md"
---

# Request to Pay (R2P)

## Lernziel

> - Das SEPA-Request-to-Pay-Modell (SRTP) vom klassischen Push-Zahlungsauftrag und von der SEPA-Lastschrift
>   strukturell abgrenzen.
> - Die vier Parteien des R2P-Vier-Parteien-Modells benennen und deren Rollen im Nachrichtenfluss erläutern.
> - Typische Anwendungsfälle (E-Commerce, B2B-Rechnungen, Abonnements) für R2P beschreiben und gegeneinander
>   abwägen.
> - Den kombinierten Ablauf R2P + SCT Inst. erklären und den Mehrwert gegenüber einer einfachen
>   Überweisungsaufforderung per E-Mail darlegen.

## Einordnung

Request to Pay (R2P) ist ein Overlay-Service auf bestehenden Zahlungsinfrastrukturen: Der Zahlungsempfänger
initiiert eine strukturierte, digitale Zahlungsaufforderung, die der Zahler aktiv bestätigen oder ablehnen
muss. Das European Payments Council (EPC) veröffentlichte 2021 das SEPA-Request-to-Pay-Rulebook (SRTP),
das einen europaweit interoperablen Standard definiert. R2P selbst ist kein Zahlungsinstrument, sondern
ein Messaging-Layer, der die eigentliche Zahlung (typischerweise per SCT oder SCT Inst.) auslöst. Diese
Entkopplung ermöglicht ein bisher in Europa fehlendes "Pull-mit-Zustimmung"-Modell jenseits der Lastschrift.

## Inhalt

### Abgrenzung: R2P vs. Überweisung vs. Lastschrift

| Merkmal | Überweisung (SCT) | Lastschrift (SDD) | Request to Pay (R2P) |
|---|---|---|---|
| Initiierung | Zahler (Push) | Gläubiger (Pull, mit Mandat) | Gläubiger löst Request aus |
| Zustimmung | Einmalig pro Zahlung | Mandat vorab erteilt | Zahler bestätigt jeden Request aktiv |
| Finalität | Nach Ausführung | Nach Settlement | Abhängig vom gewählten Zahlungsmittel |
| Widerruf | Nein (nach Ausführung) | Bis zu 8 Wochen (SEPA) | Ablehnung vor Zahlung möglich |
| Use Case | Freiwillige Zahlung | Regelmäßige Zahlungen | Rechnungsstellung, E-Commerce |

R2P kombiniert die Initiativkraft des Gläubigers (wie bei der Lastschrift) mit der expliziten Zustimmung
des Zahlers (wie bei der Überweisung). Der Zahler behält die vollständige Kontrolle: Er kann einen
Request akzeptieren, ablehnen oder eine Teilzahlung anbieten.

### Das SRTP-Vier-Parteien-Modell

Das EPC-SRTP-Rulebook definiert ein Vier-Parteien-Modell mit klaren Rollen und Nachrichtentypen:

**Payee (Zahlungsempfänger):** Sendet die Zahlungsaufforderung (Request-to-Pay-Nachricht) an seinen PSP.
Typisch: Händler, Versorgungsunternehmen, Rechnungssteller.

**Payee PSP:** Übermittelt die R2P-Nachricht über die Scheme-Infrastruktur an den Payer PSP.
Verantwortlich für die Formatkonformität und Scheme-Mitgliedschaft.

**Payer PSP:** Empfängt die R2P-Nachricht, leitet sie an den Zahler weiter (z. B. per Banking-App),
wartet auf die Entscheidung des Zahlers und übermittelt die Antwort zurück.

**Payer (Zahler):** Erhält die Aufforderung, prüft sie und entscheidet: Akzeptieren → Zahlung wird
ausgelöst; Ablehnen → Ablehnungsbenachrichtigung an Payee; Teilzahlung anbieten → Verhandlungsrunde.

### Nachrichtentypen und Status-Codes im SRTP

Das SRTP definiert einen präzisen Nachrichtensatz auf Basis von ISO 20022:

| Nachricht | Beschreibung | ISO-20022-Typ |
|---|---|---|
| Request | Zahlungsaufforderung vom Payee | pain.013 |
| Response (Accept) | Zahler akzeptiert den Request | pain.014 |
| Response (Reject) | Zahler lehnt den Request ab | pain.014 (Reject-Code) |
| Cancellation | Payee zieht Request zurück | pain.055 |
| Status Report | Statusrückmeldung vom PSP | pain.002 |

Ablehnungsgründe (Reason Codes) umfassen u. a.: AM04 (Insufficient Funds), MD01 (No Mandate),
MS03 (Reason Not Specified), CUST (Customer Decision).

### R2P Use Cases in der Praxis

**E-Commerce:** Der Händler sendet nach Bestellabschluss einen R2P mit Betrag, Bestellreferenz und
Zahlungsfrist. Der Käufer bestätigt in der Banking-App mit SCA. SCT Inst. führt die Zahlung in
Sekunden aus – ohne Kreditkartengebühren und mit sofortiger Zahlungsbestätigung.

**B2B-Rechnungen:** Ein Lieferant sendet die R2P-Nachricht mit IBAN, strukturierter Verwendungszweck-
Referenz (ISO 20022 Remittance Information) und Fälligkeitsdatum. Der Käufer genehmigt im ERP-System.
Manuelle Rechnungsverbuchung wird obsolet durch direkte Datenübernahme.

**Abonnements und Wiederkehrende Zahlungen:** Durch R2P-Sequenzen (Standing R2P) können regelmäßige
Zahlungen mit monatlicher Bestätigung abgebildet werden – mehr Transparenz als eine Lastschrift.

### R2P + SCT Inst. als ideale Kombination

R2P allein ist nur ein Messaging-Layer. Erst in Kombination mit SCT Inst. (SEPA Credit Transfer Instant)
entsteht ein vollwertiges Echtzeit-Zahlungssystem:

1. R2P-Nachricht (pain.013) geht vom Payee PSP zum Payer PSP (Sekunden)
2. Zahler bestätigt in der App (SCA, Sekunden)
3. SCT-Inst.-Zahlung (pacs.008) vom Payer PSP zum Payee PSP (< 10 Sekunden)
4. Zahlungsbestätigung (pain.002) zurück an den Payee

Die Gesamtdauer Anforderung bis Zahlungseingang: typischerweise unter 30 Sekunden.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Payee as Zahlungsempfänger (Payee)
    participant PayeePSP as Payee PSP
    participant PayerPSP as Payer PSP
    participant Payer as Zahler (Payer)

    Payee->>PayeePSP: R2P Request (Betrag, IBAN, Referenz, Fälligkeit)
    PayeePSP->>PayerPSP: pain.013 – Request-to-Pay-Nachricht
    PayerPSP->>Payer: Push-Notification / Banking-App Benachrichtigung
    Payer->>PayerPSP: Entscheidung: Akzeptieren + SCA
    PayerPSP->>PayeePSP: pain.014 – Accepted Response
    PayeePSP->>Payee: Bestätigung: Request akzeptiert
    PayerPSP->>PayeePSP: pacs.008 – SCT Inst. Zahlung
    PayeePSP->>Payee: Gutschrift innerhalb 10 Sekunden
    PayeePSP->>PayerPSP: pacs.002 – Zahlungsbestätigung
```

## Häufige Missverständnisse

**Missverständnis 1: „R2P ist eine neue Zahlungsart wie Lastschrift oder Kreditkarte."**
Richtigstellung: R2P ist kein Zahlungsinstrument, sondern ein Overlay-Messaging-Service. Die
tatsächliche Zahlung erfolgt über ein separates Zahlungsinstrument – in der Regel SCT oder SCT Inst.
R2P steuert nur die Kommunikation der Zahlungsaufforderung und die Autorisierungsbestätigung.

**Missverständnis 2: „Ein R2P-Request ist wie eine SEPA-Lastschrift – der Empfänger zieht das Geld
automatisch ein."**
Richtigstellung: Im Gegensatz zur SEPA-Lastschrift erfordert R2P bei jedem Request die aktive
Bestätigung des Zahlers. Ohne explizite Zustimmung findet keine Zahlung statt. Es gibt kein
vorab erteiltes Mandat, das den automatischen Einzug erlaubt.

**Missverständnis 3: „R2P ist in Europa bereits flächendeckend im Einsatz."**
Richtigstellung: Das SRTP-Rulebook ist zwar seit 2021 in Kraft, aber die Marktdurchdringung ist
Stand 2025 noch gering. Die fehlende Interoperabilität zwischen PSPs, mangelnde Endkundensichtbarkeit
und die Konkurrenz durch etablierte Zahlungsverfahren (Karte, PayPal) verlangsamen die Adoption.
Die EU-Verordnung zu Instant Payments könnte als Katalysator wirken.

## Querverweise

- Voraussetzung: [SEPA Credit Transfer Instant](../stufe-4-instant/sct-inst.md)
- Vertiefung: [Open Banking APIs](./open-banking-apis.md)
- Verwandte Themen: [ISO 20022 Vollmigration](./iso20022-vollmigration.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SRTP Rulebook v2.0](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-request-pay-srtp-scheme-rulebook) | EPC-Rulebook | ⭐⭐⭐⭐⭐ |
| [EPC – SRTP Scheme Overview](https://www.europeanpaymentscouncil.eu/what-we-do/other-schemes/request-pay) | Übersichtsseite | ⭐⭐⭐⭐ |
| [Deutsche Bundesbank – Request to Pay](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/zahlungsverkehrsthemen/request-to-pay) | Fachpublikation | ⭐⭐⭐⭐⭐ |
| [ISO 20022 pain.013 Message Definition](https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive?search=pain.013) | ISO-Standard | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum ist R2P kein Zahlungsinstrument, und welches Zahlungsinstrument wird in der Praxis typischerweise
   zur Ausführung der R2P-ausgelösten Zahlung verwendet?
2. Beschreibe den Unterschied zwischen einem R2P-Request und einer SEPA-Lastschrift aus Sicht des Zahlers
   hinsichtlich Zustimmung und Widerruf.
3. Welche ISO-20022-Nachrichtentypen kommen im SRTP-Nachrichtenfluss zum Einsatz, und welche Rolle
   spielen pain.013 und pain.014 jeweils?
4. Welche Faktoren hemmen die flächendeckende Einführung von R2P in Europa trotz bestehendem EPC-Rulebook,
   und was könnte die Adoption beschleunigen?
5. Erkläre, warum R2P + SCT Inst. als Kombination einen Mehrwert gegenüber einer SEPA-Lastschrift für
   den E-Commerce-Bereich bietet.
