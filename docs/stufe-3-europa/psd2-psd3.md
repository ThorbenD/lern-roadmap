---
title: "PSD2 und PSD3"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EU 2015/2366 (PSD2)"
  - "EBA: RTS on Strong Customer Authentication (EU 2018/389)"
  - "EU-Kommission: PSR/PSD3 Entwurf (2023)"
verwandte_themen:
  - "sepa-verordnung.md"
  - "../stufe-6-modern/open-banking-apis.md"
  - "../stufe-5-compliance/zag-bafin-lizenztypen.md"
---

# PSD2 und PSD3

## Lernziel

> - Die Schlüsselelemente von PSD2 (SCA, Open Banking/XS2A, neue Anbieterklassen) erläutern können.
> - Starke Kundenauthentifizierung (SCA), ihre drei Faktoren und die wichtigsten Ausnahmen (Exemptions) kennen.
> - AISP, PISP und ASPSP als PSD2-Anbieterklassen definieren.
> - Den geplanten Übergang zu PSD3/PSR und die wichtigsten Änderungen einordnen.

## Einordnung

PSD2 ist die wichtigste EU-Regulierung im Zahlungsverkehr des letzten Jahrzehnts. Sie hat Open Banking eingeführt, starke Authentifizierung zur Pflicht gemacht und den Wettbewerb im Zahlungsverkehr durch neue Anbieterklassen intensiviert. PSD3/PSR ist die geplante Weiterentwicklung für die 2020er Jahre.

## Inhalt

### PSD2 — Payment Services Directive 2

**Rechtliche Grundlage:** EU-Richtlinie 2015/2366, verabschiedet November 2015, umgesetzt bis Januar 2018
**Deutsche Umsetzung:** ZAG (Zahlungsdiensteaufsichtsgesetz) 2018

**Drei Kernthemen von PSD2:**

**1. Starke Kundenauthentifizierung (SCA)**
**2. Open Banking (XS2A — Access to Account)**
**3. Neue Zahlungsdienstleister-Klassen (AISP, PISP)**

### Starke Kundenauthentifizierung (SCA)

**Rechtliche Grundlage:** PSD2 Art. 97 + EBA RTS on SCA (EU-VO 2018/389)

**Definition SCA:**
Authentifizierung, die mindestens zwei der drei unabhängigen Faktoren nutzt:

| Faktor | Definition | Beispiele |
|---|---|---|
| Wissen | Etwas, das nur der Nutzer weiß | PIN, Passwort, Geheimfrage |
| Besitz | Etwas, das nur der Nutzer besitzt | Smartphone (OTP), Chipkarte, Hardware-Token |
| Inhärenz | Etwas, das der Nutzer ist | Fingerabdruck, Gesichtserkennung, Iris-Scan |

**Anforderung:** Die zwei Faktoren müssen aus verschiedenen Kategorien stammen und **dynamisch verknüpft** sein (z.B. OTP enthält Betrag und IBAN der Zahlung → Manipulation erkennbar).

**SCA-Ausnahmen (Exemptions):**

| Ausnahme | Bedingung | Schwellenwert |
|---|---|---|
| Low Value | Betrag ≤ 30 EUR | Max. 5 Transaktionen oder 100 EUR kumulativ |
| Transaction Risk Analysis (TRA) | Bank analysiert Risiko in Echtzeit | ≤ 100/250/500 EUR bei niedrigen Fraud-Raten |
| Trusted Beneficiary | Zahlungsempfänger vom Kunden als vertrauenswürdig markiert | Kein Limit |
| Corporate Payments | Juristische Person nutzt dedizierte Prozesse | Keine Exemptions |
| Recurring Transactions | Wiederkehrende Zahlung gleicher Betrag/Empfänger | Nur erstes Mal SCA |
| Contactless POS | Kontaktlose Zahlung an Terminal | ≤ 50 EUR (max. 5x oder 150 EUR kumulativ) |

**3DS2 (3-D Secure 2.0):**
Protokoll für SCA bei E-Commerce-Kartenzahlungen. Ermöglicht datenreiche SCA-Prüfung durch den Issuer mit über 100 Datenpunkten → höhere Genehmigungsquoten und weniger Friction als 3DS1.

### Open Banking — XS2A (Access to Account)

**Kernidee:**
Banken müssen Dritten (mit Kundenzustimmung) standardisierte Schnittstellen (APIs) zur Verfügung stellen — sowohl für Kontoinformationen als auch für Zahlungsauslösung.

**Rechtliche Grundlage:** PSD2 Art. 66–67 + EBA RTS Art. 30 (Dedicated Interface oder Fallback)

**Typen der XS2A-Schnittstellen:**
- **Dedicated Interface:** Speziell für TPPs (Third Party Providers) entwickelte API
- **Fallback Interface:** Wenn Dedicated Interface ausfällt → Fallback auf Online-Banking mit Hilfslösung
- Banken hatten bis September 2019 Zeit, Dedicated Interfaces bereitzustellen

### AISP, PISP, ASPSP — Neue Anbieterklassen

**AISP (Account Information Service Provider):**
- Aggregiert Kontoinformationen aus mehreren Bankkonten
- Beispiele: Finanzmanagement-Apps (z.B. Finanzblick, YNAB mit Bank-Integration)
- Lizenz: AISP-Zulassung nach ZAG
- Keine Zahlungsauslösung!

**PISP (Payment Initiation Service Provider):**
- Löst Zahlungen direkt vom Bankkonto des Kunden aus
- Beispiele: SOFORT Überweisung, Klarna (für Sofortüberweisung), giropay
- Lizenz: PISP-Zulassung nach ZAG (oder vollständige ZI-Lizenz)
- Kein Kontoinformationszugang ohne zusätzliche AISP-Lizenz

**ASPSP (Account Servicing Payment Service Provider):**
- Die kontoführende Bank
- Muss die XS2A-Schnittstelle bereitstellen
- Muss AISP und PISP zulassen, wenn der Kunde zustimmt

**Haftung bei Missbrauch (PSD2 Art. 73/74):**
- PISP löst Zahlung aus, die nicht autorisiert war → ASPSP haftet zunächst dem Kunden gegenüber
- ASPSP kann sich an PISP regressieren, wenn PISP schuldhaft war

### PSD2 RTS (Regulatory Technical Standards)

**EBA RTS on SCA and Common Secure Communication:**
- Definiert technische Anforderungen für SCA
- Definiert offene Standards für Kommunikation zwischen ASPSP und TPPs
- Verbietet Banken, TPPs durch "Obstacles" (z.B. CAPTCHAs, unangekündigte Resets) zu behindern

### PSD3 / PSR (Geplant)

**EU-Kommission Entwurf 2023:**
Die EU-Kommission hat 2023 Entwürfe für:
- **PSD3** (Payment Services Directive 3): Ergänzende Richtlinie
- **PSR** (Payment Services Regulation): Direkt anwendbare Verordnung (ersetzt PSD-Richtlinien)

**Wichtigste geplante Änderungen:**
1. **Konsolidierung zu PSR:** PSD3 + PSD2 in einer direkten EU-Verordnung (kein Umsetzungsaufwand für Mitgliedsstaaten)
2. **Open Finance:** Ausdehnung des Datenzugangs auf Versicherungen, Investments, Altersvorsorge (FIDA-Verordnung parallel)
3. **IBAN/Name-Check:** Gesetzliche Pflicht zur Empfänger-Verifizierung (Schutz vor Authorized Push Payment Fraud)
4. **Haftungsverbesserungen für Verbraucher:** Strengere Haftung der Banken bei APP-Fraud
5. **E-Geld:** E-Geld-Richtlinie in PSR integriert
6. **Zahlensystem-Zugang für Fintech:** Direktzugang zu RTGS für neue Markteilnehmer

**Status (Stand 2026):** Gesetzgebungsverfahren im EU-Parlament und Rat noch laufend.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant K as Kunde
    participant PISP as PISP (z.B. SOFORT)
    participant ASPSP as Bank des Kunden
    participant H as Händler

    K->>H: "Bezahlen mit SOFORT"
    H->>PISP: Zahlungsanforderung 100 EUR

    PISP->>K: Weiterleitung zur Bank
    K->>ASPSP: Login + SCA (2 Faktoren)
    Note over ASPSP: SCA: Wissen (PIN)<br/>+ Besitz (TAN auf Smartphone)

    ASPSP->>PISP: Konto-Zugang gewährt (OAuth 2.0)
    PISP->>ASPSP: Zahlungsauftrag 100 EUR an Händler

    Note over ASPSP: Zahlung initiiert (SCT)
    ASPSP-->>PISP: Bestätigung
    PISP-->>H: Zahlungsbestätigung
    H->>K: "Bestellung bestätigt"
```

## Häufige Missverständnisse

**1. "SCA bedeutet immer 2-Faktor-Authentifizierung"**
SCA bedeutet zwei der drei Faktoren (Wissen, Besitz, Inhärenz). Die Anzahl der Schritte kann variieren. Biometrische Authentifizierung zählt als ein Faktor (Inhärenz). Ein 6-stelliger Code per SMS (Besitz) plus PIN (Wissen) = SCA.

**2. "Banken müssen alle Exemptions immer anbieten"**
Banken können Exemptions nutzen, müssen es aber nicht. Konservative Banken wenden immer SCA an, auch bei Low-Value-Transaktionen. Die Exemptions sind Erlaubnisse, keine Pflichten.

**3. "AISP und PISP können ohne Zulassung operieren"**
AISPs und PISPs brauchen eine ZAG-Zulassung (AISP-Registration oder PISP-Zulassung) und müssen im BaFin-Register geführt sein. ASPSPs dürfen unzugelassenen TPPs keinen Zugang gewähren.

**4. "PSD3 ist bereits in Kraft"**
Stand 2026: Das Gesetzgebungsverfahren für PSD3/PSR läuft noch. PSD2 ist weiterhin geltendes Recht.

## Querverweise

- Voraussetzung: [ZAG und BaFin-Lizenztypen](../stufe-5-compliance/zag-bafin-lizenztypen.md)
- Vertiefung: [Open Banking APIs](../stufe-6-modern/open-banking-apis.md), [Digitaler Euro/CBDC](../stufe-6-modern/digitaler-euro-cbdc.md)
- Verwandte Themen: [SEPA-Verordnung](sepa-verordnung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU 2015/2366 (PSD2)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [EBA RTS on SCA (EU 2018/389)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32018R0389) | EU-Verordnung (RTS) | ⭐⭐⭐⭐⭐ |
| [EU-Kommission: PSR/PSD3 Vorschlag (2023)](https://ec.europa.eu/finance/docs/law/230628-proposal-revised-payment-services-regulation_en.pdf) | EU-Kommissionsentwurf | ⭐⭐⭐⭐ |
| [ZAG (2018)](https://www.gesetze-im-internet.de/zag_2018/) | Deutsches Recht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was sind die drei Faktoren der Starken Kundenauthentifizierung (SCA), und welche müssen kombiniert werden?
2. Was ist der Unterschied zwischen einem AISP, einem PISP und einem ASPSP?
3. Welche SCA-Ausnahme (Exemption) gilt bei Zahlungen unter 30 EUR, und unter welchen Bedingungen?
4. Was ist das XS2A-Konzept, und welche zwei Schnittstellentypen müssen Banken anbieten?
5. Welche wesentlichen Neuerungen plant PSD3/PSR gegenüber PSD2?
