---
title: "SWIFT gpi — Global Payments Innovation"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "SWIFT: gpi Overview and Statistics"
  - "SWIFT: gpi Rulebook"
  - "BIS CPMI: Enhancing Cross-Border Payments (2020)"
verwandte_themen:
  - "swift-netzwerk-governance.md"
  - "swift-mt-nachrichten.md"
  - "mx-nachrichten-iso20022.md"
---

# SWIFT gpi — Global Payments Innovation

## Lernziel

> - SWIFT gpi als Initiative zur Verbesserung von Geschwindigkeit, Transparenz und Nachverfolgbarkeit grenzüberschreitender Zahlungen erklären.
> - Den UETR als zentrales Element des gpi-Trackings verstehen.
> - Die gpi-Servicelevel (gCCT, gCOV, gSRP, gFIT) unterscheiden.
> - Den gpi Observer und die Compliance-Anforderungen für gpi-Banken kennen.
> - SWIFT gpi im Kontext der G20 Roadmap für grenzüberschreitende Zahlungen einordnen.

## Einordnung

SWIFT gpi ist die wichtigste Innovation im internationalen Zahlungsverkehr der letzten Dekade. Seit 2017 hat gpi die Transparenz und Geschwindigkeit von SWIFT-Zahlungen dramatisch verbessert. Das Verständnis von gpi ist heute Grundvoraussetzung für professionelle Zahlungsverkehrsarbeit im internationalen Kontext.

## Inhalt

### Ausgangslage vor SWIFT gpi

**Probleme des klassischen SWIFT-Zahlungsverkehrs:**
1. **Keine Transparenz:** Auftraggeber wusste nicht, wo die Zahlung sich befindet
2. **Unbekannte Gebühren:** Jede Korrespondenzbank zog unklar definierte Gebühren ab
3. **Keine Garantie für Ausführungszeit:** Zahlungen konnten Tage dauern
4. **Kein Status-Tracking:** Keine standardisierte Möglichkeit, den Zahlungsstatus abzufragen
5. **Daten-Abschneidung:** Verwendungszweck und Auftraggeber-Infos gingen in Ketten verloren

**Kontext:**
Vor gpi hatten nur ca. 50% der SWIFT-Zahlungen eine Ausführungszeit unter einem Arbeitstag. Ende-zu-Ende-Nachverfolgung war unmöglich.

### Was ist SWIFT gpi?

SWIFT gpi (Global Payments Innovation) ist ein SWIFT-Service-Level-Framework, das 2017 eingeführt wurde und folgende Anforderungen an teilnehmende Banken stellt:

**Drei Grundprinzipien von gpi:**

**1. Schnelligkeit (Speed):**
gpi-Banken müssen Zahlungen am selben Tag und in vielen Korridoren innerhalb von Minuten ausführen.

**2. Transparenz (Transparency):**
Banken müssen alle Abzüge vorab mitteilen. "Fees confirmed" — der Empfänger erhält entweder den vollen Betrag oder weiß im Voraus, was abgezogen wird.

**3. Nachverfolgbarkeit (Tracking):**
Jede gpi-Transaktion hat einen UETR (Unique End-to-End Transaction Reference). Der Status jeder Transaktion wird im SWIFT gpi Tracker gespeichert und ist für alle Banken in der Kette abrufbar.

### Der UETR: Herzstück des gpi-Trackings

**UETR (Unique End-to-End Transaction Reference):**
- UUID v4 Format: `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`
- Wird von der Auftraggeber-Bank generiert und bleibt für die gesamte Transaktionskette unveränderlich
- In MT103: Block 3, Feld {121:}
- In pacs.008: Feld `<UETR>`

**SWIFT gpi Tracker:**
- Zentraler SWIFT-Service, der den Status aller gpi-Transaktionen speichert
- Jede gpi-Bank aktualisiert den Status für ihren Teil der Transaktion
- Status-Codes: ACTC (Accepted), ACSP (Accepted Settlement in Process), ACCC (Accepted Credit Completed), RJCT (Rejected)

**Tracker-Abfrage:**
- Banken können den gpi Tracker über SWIFTNet InterAct abfragen
- SWIFT gpi Tracker API ermöglicht direkten Systemzugang
- gpi for Corporates (g4C): Erlaubt auch Unternehmenskunden direkten Tracker-Zugang

### gpi Servicelevel im Überblick

**gCCT (gpi for Customer Credit Transfer):**
- Entspricht dem klassischen MT103 / pacs.008
- Kernprodukt des gpi-Programms
- Anforderung: Same-day settlement, Transparenz über Gebühren, UETR-Tracking

**gCOV (gpi for Cover Payments):**
- Cover Payments (MT202 COV / pacs.009 COV) mit gpi-Tracking
- UETR-Verknüpfung zwischen Cover-Zahlung und Customer Transfer

**gSRP (gpi Stop and Recall Payment):**
- Standardisierter Prozess zur Rückrufung von Zahlungen
- Vor gpi SRP: Bank musste bilaterale Anfragen per E-Mail/Fax stellen — zeitaufwändig und fehleranfällig
- Mit gSRP: Standardisierte gpi Tracker-basierte Rückruf-Anfrage
- SLA: Ziel-Antwortzeit 24 Stunden

**gFIT (gpi for Financial Institutions Transfers):**
- gpi-Tracking für reine Interbankzahlungen (MT202 ohne COV)

**SWIFT gpi Instant:**
Erweiterung, die gpi mit nationalen Instant-Payment-Systemen (TIPS, Faster Payments UK, RTP USA etc.) verknüpft. End-to-End in Sekunden über internationale Grenzen.

### gpi-Statistiken (Stand 2023–2024)

- **Abdeckung:** Über 4.500 Banken in über 200 Ländern nutzen gpi
- **Transaktionsvolumen:** Täglich über 300 Milliarden USD über gpi
- **Geschwindigkeit:** Ca. 50% aller gpi-Zahlungen werden innerhalb von 30 Minuten gutgeschrieben
- **Same-day:** Ca. 75–80% werden am selben Tag gutgeschrieben
- **Tracker-Aktualisierungen:** Milliarden von Status-Updates täglich im gpi Tracker

### gpi Observer: Compliance-Überwachung

**SWIFT gpi Observer** ist ein automatisiertes Monitoring-Tool:
- Überwacht die Compliance der gpi-Banken mit den SLA-Anforderungen
- Misst Ausführungszeiten, Gebühren-Reporting, UETR-Nutzung
- Erstellt Reports für die teilnehmenden Banken
- Banken können ihre eigene Performance verfolgen und mit Peers vergleichen

**gpi Membership Requirements:**
- Unterzeichnung des gpi Adherence Agreement
- Technische Implementierung des UETR in allen Zahlungsnachrichten
- Aktualisierung des gpi Trackers bei jeder Transaktion
- Einhaltung der SLA-Anforderungen für Ausführungszeit

### SWIFT Go: gpi für kleinere Beträge

**SWIFT Go** (seit 2021) ist eine vereinfachte gpi-Variante speziell für:
- Kleinere Beträge (typisch < 10.000 USD/EUR)
- Remittance-Zahlungen (Privatpersonen senden Geld ins Ausland)

**Merkmale SWIFT Go:**
- Fixe, vorab kommunizierte Gebühren (kein SHA-Unsicherheitsproblem)
- Garantierte Ausführungszeit (typisch < 2 Geschäftstage, viele Korridore am selben Tag)
- Volle Transparenz für Endkunden
- Konkurriert direkt mit Wise (TransferWise), Remitly, Western Union

**Positionierung:**
SWIFT Go ermöglicht es Banken, im Remittance-Markt konkurrenzfähig zu bleiben, der sonst von Fintechs dominiert wird.

### gpi im Kontext: G20 Roadmap grenzüberschreitende Zahlungen

**G20/BIS Ziele (2020):**
Die G20-Länder haben sich auf Ziele für grenzüberschreitende Zahlungen geeinigt:
- Kosten: Max. 1% im globalen Durchschnitt bis 2027 (aktuell: ca. 6% für Remittances)
- Geschwindigkeit: 75% der grenzüberschreitenden Zahlungen ≤ 1 Stunde bis 2027
- Transparenz: 100% Kosten-Transparenz vor der Zahlung
- Zugänglichkeit: Alle Menschen sollen Zugang zu internationalen Zahlungen haben

**SWIFT gpi-Beitrag:**
SWIFT gpi adressiert Geschwindigkeit und Transparenz für institutionelle Zahlungen. SWIFT Go adressiert Remittance-Kosten und Zugänglichkeit.

**Weitere Initiativen in der G20 Roadmap:**
- ISO 20022 (strukturierte Daten)
- PvP (Payment versus Payment) für FX
- Interoperabilität von Fast-Payment-Systemen
- CBDC für Wholesale Settlement

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Auftraggeber as Auftraggeber
    participant DBFrankfurt as Deutsche Bank<br/>Frankfurt (gpi Bank)
    participant gpiTracker as SWIFT gpi Tracker
    participant JPMorgan as JPMorgan Chase<br/>New York (gpi Bank)
    participant Empfaenger as Empfänger

    Auftraggeber->>DBFrankfurt: USD 50.000 nach New York

    DBFrankfurt->>DBFrankfurt: UETR generieren:<br/>550e8400-e29b-41d4-a716-446655440000

    DBFrankfurt->>gpiTracker: Status-Update:<br/>UETR + ACTC (Accepted)<br/>Timestamp

    DBFrankfurt->>JPMorgan: pacs.008 mit UETR<br/>Gebühren transparent kommuniziert

    JPMorgan->>gpiTracker: Status-Update:<br/>UETR + ACSP (Processing)<br/>Timestamp

    JPMorgan->>Empfaenger: USD 50.000 gutschreiben

    JPMorgan->>gpiTracker: Status-Update:<br/>UETR + ACCC (Credit Completed)<br/>Timestamp + credited amount

    Note over Auftraggeber,gpiTracker: Auftraggeber kann per<br/>gpi Tracker-App oder<br/>Bank-Portal verfolgen
```

## Häufige Missverständnisse

**1. "SWIFT gpi ist ein separates Zahlungssystem"**
gpi ist kein separates System — es ist eine Schicht von SLAs, Tracking und Standards auf der bestehenden SWIFT-Infrastruktur. Zahlungen laufen weiterhin über dieselben Korrespondenzbanken und RTGS-Systeme.

**2. "Alle SWIFT-Zahlungen sind automatisch gpi-Zahlungen"**
Gpi erfordert die aktive Teilnahme der Bank und die Implementierung des UETR-Trackings. Banken, die nicht am gpi-Programm teilnehmen, senden weiterhin klassische MT103-Nachrichten ohne gpi-Tracking.

**3. "gpi garantiert Ausführung in Minuten"**
gpi verbessert die Ausführungszeit erheblich, garantiert aber keine Minutenschnelle für alle Korridore. Die Ausführungszeit hängt von Öffnungszeiten der RTGS-Systeme, Zeitzonenunterschieden und Compliance-Checks ab.

**4. "SWIFT gpi ersetzt Korrespondenzbanken"**
gpi macht Korrespondenzbanken transparenter und effizienter, ersetzt sie aber nicht. Die Abwicklung läuft weiterhin über Nostro/Vostro-Konten und Korrespondenzbanken.

## Querverweise

- Voraussetzung: [SWIFT Netzwerk und Governance](swift-netzwerk-governance.md), [SWIFT MT-Nachrichten](swift-mt-nachrichten.md)
- Vertiefung: [MX-Nachrichten ISO 20022](mx-nachrichten-iso20022.md), [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md)
- Verwandte Themen: [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md), [Fintech Geschäftsmodelle](../stufe-7-experten/fintech-geschaeftsmodelle.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT gpi Overview](https://www.swift.com/our-solutions/swift-gpi) | SWIFT-Dokumentation | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Enhancing Cross-Border Payments (2020)](https://www.bis.org/cpmi/publ/d193.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |
| [G20 Roadmap for Enhancing Cross-Border Payments](https://www.fsb.org/2020/10/enhancing-cross-border-payments-stage-3-roadmap/) | G20/FSB-Dokument | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche drei Grundprobleme des klassischen SWIFT-Zahlungsverkehrs adressiert SWIFT gpi?
2. Was ist ein UETR, und wie wird er in der gpi-Transaktionskette verwendet?
3. Was ist SWIFT Go, und welche Zielgruppe adressiert es im Vergleich zu gCCT?
4. Was macht der gpi Observer, und warum ist er für das gpi-Programm wichtig?
5. Welche Ziele hat die G20-Roadmap für grenzüberschreitende Zahlungen bis 2027, und wie trägt SWIFT gpi dazu bei?
