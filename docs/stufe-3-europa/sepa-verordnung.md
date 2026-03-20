---
title: "SEPA-Verordnung und EU-Sofortzahlungsverordnung"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EU 260/2012 — SEPA-Verordnung"
  - "EU 2024/886 — Instant Payments Regulation"
  - "EU-Kommission: FAQ zur Instant Payments Regulation"
verwandte_themen:
  - "sepa-geschichte-ziele.md"
  - "../stufe-2-inland/sepa-instant-credit-transfer.md"
  - "psd2-psd3.md"
---

# SEPA-Verordnung und EU-Sofortzahlungsverordnung

## Lernziel

> - Die EU-SEPA-Verordnung 260/2012 und ihre wesentlichen Anforderungen kennen.
> - Die EU-Sofortzahlungsverordnung 2024/886 (Instant Payments Regulation) vollständig beschreiben können.
> - Die Konsequenzen für Banken aus beiden Verordnungen ableiten können.
> - Die neue Sanktionsscreening-Methodik der EU 2024/886 erklären.

## Einordnung

Zwei EU-Verordnungen haben die SEPA-Landschaft maßgeblich geprägt: EU 260/2012 machte SEPA zur Pflicht (und beendete nationale Formate), EU 2024/886 macht Instant Payments zur Pflicht und führt weitreichende Anforderungen für alle Banken ein. Beide sind direkt anwendbare EU-Verordnungen — keine Umsetzung in nationales Recht erforderlich.

## Inhalt

### EU 260/2012 — SEPA-Verordnung

**Vollständiger Titel:** Verordnung (EU) Nr. 260/2012 des Europäischen Parlaments und des Rates vom 14. März 2012 zur Festlegung der technischen Vorschriften und der Geschäftsanforderungen für Überweisungen und Lastschriften in Euro

**Wesentliche Anforderungen:**

**1. IBAN-Pflicht (Art. 5):**
- Banken und PSPs dürfen für SEPA-Zahlungen nur IBANs verwenden (nicht mehr Kontonummer + BLZ)
- Kunden können IBAN nutzen (kein BIC mehr erforderlich)

**2. Abschaffung nationaler Instrumente:**
- Alle nationalen EUR-Überweisungs- und Lastschrift-Instrumente mussten durch SCT/SDD ersetzt werden
- Fristen: 1. Februar 2014 (Verbraucher), 1. August 2014 (Unternehmen, verlängert)

**3. Erreichbarkeitspflicht:**
- Banken, die EUR-Konten führen, müssen für SCT und SDD erreichbar sein
- Keine "Rosinenpickerei" — wer EUR-Konten anbietet, muss SEPA vollständig unterstützen

**4. BIC-Abschaffung (Art. 5 Abs. 7):**
- Ab 2016: Kein BIC mehr für EU-interne SEPA-Zahlungen erforderlich
- Banken müssen BIC selbst ermitteln (aus IBAN)

**Bedeutung:**
EU 260/2012 war der gesetzliche Zwang, der die freiwillige SEPA-Initiative zu einem bindenden Standard machte. Ohne diese Verordnung hätten viele Banken nationale Formate behalten.

### EU 2024/886 — Instant Payments Regulation

**Vollständiger Titel:** Verordnung (EU) 2024/886 des Europäischen Parlaments und des Rates vom 13. März 2024 zur Änderung der Verordnungen (EU) Nr. 260/2012 und (EU) 2021/1230 und der Richtlinien 98/26/EG und (EU) 2015/2366 in Bezug auf Sofortzahlungen in Euro

**Inkraftgetreten:** 8. April 2024 (20 Tage nach Veröffentlichung im Amtsblatt)

**Wesentliche Anforderungen:**

**1. Erreichbarkeitspflicht (Mandatory Reachability):**

| Region | Pflicht zum Empfangen | Pflicht zum Senden |
|---|---|---|
| Euro-Länder (PSPs) | 9. Oktober 2025 | 9. Oktober 2025 |
| Nicht-Euro-EU-Länder (PSPs) | 9. Juli 2027 | 9. April 2028 |

Alle PSPs, die EUR-Überweisungen anbieten, müssen auch SCT Inst. anbieten.

**2. Preisgleichheit (No-Surcharge Rule):**
- PSPs dürfen für SCT Inst. nicht mehr verlangen als für Standard-SCT
- Ziel: Kein ökonomisches Hindernis für die Nutzung von Instant Payments
- Bisherige Praxis in einigen Ländern: Aufpreis für Instant (bis zu 1 EUR oder mehr) → Jetzt verboten

**3. Sanktionsscreening (Art. 5c):**
Revolutionäre Änderung der Screening-Methodik:
- **Alt:** Transaktionsbasiertes Screening — jede Zahlung wird in Echtzeit gegen Sanktionslisten geprüft (Problem: kaum in 10 Sekunden machbar)
- **Neu:** Listen-basiertes Kunden-Screening
  - PSPs prüfen ihren gesamten Kundenstamm täglich gegen Sanktionslisten
  - Bei Neukunden: Prüfung bei Kontoeröffnung
  - Vor Transaktionsausführung: Keine vollständige Echtzeit-Sanktionsprüfung mehr erforderlich
  - Ausnahme: Bei konkretem Verdacht immer noch einzufrierende Gelder

**4. IBAN-Name-Check (Verification of Payee, Art. 5a):**
- PSPs müssen prüfen, ob IBAN und angegebener Empfängername übereinstimmen
- Ergebnis wird dem Zahler vor Ausführung angezeigt
- Schützt vor "Authorized Push Payment Fraud" (Betrug durch Kontonummernaustausch)
- Umsetzungsfrist: Gleiche Fristen wie Erreichbarkeit

**5. Keine Mehrkosten für Empfänger:**
Empfänger von Instant Payments dürfen für das Empfangen nicht extra belastet werden.

### Konsequenzen für Banken

**Technische Anforderungen:**
- 24/7/365-Betrieb der Zahlungsverarbeitungs-IT
- TIPS- oder RT1-Anbindung
- Kunden-Screening-System gegen Sanktionslisten (täglicher Batch)
- IBAN-Name-Check-API-Integration

**Operationelle Anforderungen:**
- Anpassung von SLAs mit IT-Dienstleistern (24/7)
- Schulung des Supports (Kunden fragen nach Instant)
- Überprüfung der Pricing-Struktur

**Compliance-Anforderungen:**
- Implementierung des neuen Sanktionsscreening-Konzepts
- Dokumentation des Listen-basierten Screening-Prozesses
- Integration mit Sanktionslisten-Datenanbietern

**Kosten:**
Die Umsetzung ist teuer — besonders für kleinere Institute. EU-Kommission schätzte Einmalinvestitionskosten von Milliarden EUR für die gesamte EU-Bankenlandschaft. Gegenüber: Langfristige Effizienzgewinne durch schnellere Zahlungen.

## Häufige Missverständnisse

**1. "EU 260/2012 und EU 2024/886 sind dieselbe Verordnung"**
Nein. EU 260/2012 = SEPA-Pflicht (Enddate 2014). EU 2024/886 = Instant-Payments-Pflicht (2025/2027). EU 2024/886 ändert EU 260/2012, ergänzt aber neue Instant-Anforderungen.

**2. "Banken müssen ab Oktober 2025 sofort alle Instant Payments verarbeiten"**
Die Frist gilt für die Erreichbarkeit (können Zahlungen empfangen und senden). Die technische Implementierung war seit 2024 bekannt und musste vorbereitet werden.

**3. "Das neue Sanktionsscreening (Listen-basiert) ist weniger sicher als transaktionsbasiertes Screening"**
Das listen-basierte Screening ist regelmäßig und umfassend. Transaktionsbasiertes Screening in Echtzeit war für Instant technisch kaum machbar und hatte hohe False-Positive-Raten. Beide Methoden haben Vor- und Nachteile.

## Querverweise

- Voraussetzung: [SEPA Geschichte und Ziele](sepa-geschichte-ziele.md), [SEPA Instant Credit Transfer](../stufe-2-inland/sepa-instant-credit-transfer.md)
- Vertiefung: [Sanktionsprüfung](../stufe-4-international/sanktionspruefung-azv.md), [TIPS](tips-instant-settlement.md)
- Verwandte Themen: [PSD2 und PSD3](psd2-psd3.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU 260/2012 — SEPA-Verordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0260) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [EU 2024/886 — Instant Payments Regulation](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R0886) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [Bundesbank: EU-Sofortzahlungsverordnung](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/sepa/instant-payments) | Bundesbank-Info | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was war das zentrale Ziel der EU-SEPA-Verordnung 260/2012?
2. Bis wann müssen Euro-Raum-PSPs nach EU 2024/886 SCT Inst. empfangen und senden können?
3. Erklären Sie die Preisgleichheitsregel: Was bedeutet "kein Aufpreis für Instant"?
4. Warum hat die EU 2024/886 das transaktionsbasierte Sanktionsscreening durch ein listen-basiertes Kunden-Screening ersetzt?
5. Was ist der IBAN-Name-Check, und welches Betrugsrisiko adressiert er?
