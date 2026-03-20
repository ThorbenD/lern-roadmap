---
title: "Open Banking & APIs (PSD2-Schnittstellen)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "PSD2 – Payment Services Directive 2 (EU 2015/2366)"
  - "Berlin Group NextGenPSD2 Framework v1.3"
  - "EBA RTS on Strong Customer Authentication (EU 2018/389)"
verwandte_themen:
  - "./request-to-pay.md"
  - "./iso20022-vollmigration.md"
  - "./wallet-systeme.md"
---

# Open Banking & APIs (PSD2-Schnittstellen)

## Lernziel

> - Die drei PSD2-API-Typen AIS, PIS und CBPII inhaltlich abgrenzen und deren regulatorische Grundlage in der PSD2 benennen.
> - Die Rollen AISP, PISP und ASPSP im Open-Banking-Ökosystem beschreiben und typische Akteure zuordnen.
> - Den Ablauf einer Zahlungsauslösung über eine PIS-Schnittstelle (PISP → ASPSP) im Sequenzdiagramm erklären.
> - Den Berlin-Group-NextGenPSD2-Standard vom Open-Banking-UK-Ansatz abgrenzen und regulatorische Unterschiede benennen.

## Einordnung

Die PSD2 (Payment Services Directive 2, EU 2015/2366) verpflichtete Kreditinstitute ab September 2019,
standardisierte Schnittstellen für den Zugang zu Zahlungskonten bereitzustellen – das sogenannte XS2A-Prinzip
(Access to Account). Open Banking beschreibt das daraus entstandene Ökosystem, in dem lizenzierte
Drittdienstleister (Third Party Providers, TPP) mit Kundenzustimmung auf Kontodaten zugreifen oder Zahlungen
auslösen können. In der EU hat sich der Berlin-Group-NextGenPSD2-Standard als de-facto-Referenzimplementierung
etabliert, während das britische Open Banking (nach dem Brexit) einen eigenen, teilweise restriktiveren Ansatz
verfolgt.

## Inhalt

### XS2A – Access to Account als regulatorisches Fundament

Das XS2A-Prinzip ist der Kern der PSD2: Kontoführende Zahlungsdienstleister (ASPSP – Account Servicing
Payment Service Provider) müssen Drittdienstleistern nach Kundenzustimmung Zugang gewähren. Die EBA
(European Banking Authority) hat in den Regulatory Technical Standards (RTS) on SCA (EU 2018/389) die
technischen Anforderungen konkretisiert. Eine Fallback-Schnittstelle (Bildschirmauslesen) ist nur noch
erlaubt, wenn die dedizierte Schnittstelle nicht verfügbar ist. Wichtige Anforderungen an ASPSP-Schnittstellen:
Verfügbarkeit von mindestens 99,5 %, Antwortzeiten vergleichbar zum Online-Banking, regelmäßige
Testumgebungen für TPPs.

### Die drei API-Typen: AIS, PIS, CBPII

**AIS – Account Information Service:**
Ermöglicht das Auslesen von Kontoinformationen (Kontostand, Transaktionshistorie, Kontodetails) mit
Zustimmung des Zahlungsdienstnutzers. Typische Anwendungsfälle: Multibanking-Apps, Bonitätsprüfung,
Buchhaltungs-Software. Zugriff auf Transaktionshistorie ist auf 90 Tage ohne erneute SCA begrenzt
(gemäß RTS Art. 10). Der lizenzierte Drittdienstleister heißt **AISP** (Account Information Service Provider).

**PIS – Payment Initiation Service:**
Erlaubt das Auslösen von Zahlungen direkt vom Konto des Zahlers ohne Nutzung einer Karte. Der
Zahlungsempfänger bekommt sofort eine Zahlungsbestätigung, die Bank führt die Zahlung aus. Typisch:
E-Commerce-Checkout, Sofortüberweisung-ähnliche Produkte. Der lizenzierte Drittdienstleister heißt
**PISP** (Payment Initiation Service Provider). Wichtig: Der PISP hält zu keinem Zeitpunkt Kundengeld.

**CBPII – Card-Based Payment Instrument Issuer:**
Erlaubt das Prüfen, ob ausreichend Deckung für eine kartenbasierte Zahlung vorhanden ist (Funds
Confirmation / CoF). Relevant für kartenausgebende TPPs, die keine eigene Kontoführung betreiben.

### Rollen im Open-Banking-Ökosystem

| Rolle | Beschreibung | Beispiel |
|---|---|---|
| ASPSP | Kontoführende Bank, stellt API bereit | Deutsche Bank, Sparkasse |
| AISP | Liest Kontodaten mit Zustimmung aus | Finanzguru, YNAB |
| PISP | Löst Zahlungen vom Konto aus | Sofort GmbH (Klarna), Truelayer |
| CBPII | Prüft Deckung für kartenbasierte Zahlung | Kartenherausgeber ohne Kontoführung |
| PSU | Payment Service User – der Kontoinhaber | Endkunde |

### Berlin Group NextGenPSD2 vs. Open Banking UK

Der **Berlin Group NextGenPSD2**-Standard (aktuell v1.3) ist eine von einem europäischen
Industriekonsortium entwickelte Referenzimplementierung der PSD2-Anforderungen. Er definiert konkrete
API-Endpunkte, Datenformate (JSON/XML) und Authentifizierungsabläufe. Nicht alle ASPSP implementieren
exakt denselben Standard – es gibt nach wie vor Variationen zwischen nationalen Märkten.

**Open Banking UK** wurde vom britischen Competition and Markets Authority (CMA) mandatiert und betrifft
zunächst die neun größten britischen Banken. Die OBIE (Open Banking Implementation Entity) hat einen
einheitlichen technischen Standard (FAPI-Profil) für alle Teilnehmer definiert, was zu höherer
Interoperabilität führt als in der EU. Nach dem Brexit ist Open Banking UK regulatorisch von PSD2
entkoppelt und wird durch den Payment Services Regulations 2017 (UK-PSR) geregelt.

### Starke Kundenauthentifizierung (SCA) bei API-Nutzung

SCA ist auch bei API-Zugriffen durch TPPs verpflichtend. Es gelten dieselben Anforderungen wie im
direkten Online-Banking: zwei von drei Faktoren (Wissen, Besitz, Inhärenz). Für AIS gilt: Nach initialer
Einwilligung mit SCA kann 90 Tage ohne erneute SCA auf Kontodaten zugegriffen werden. Für PIS: Jede
Zahlungsauslösung erfordert SCA, außer es greift ein Ausnahmetatbestand (z. B. Trusted Beneficiary,
Low-Value Payment unter 30 EUR). OAuth 2.0 mit PKCE ist der technische Rahmen für die Autorisierungsdelegation.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant PSU as Zahler (PSU)
    participant Merchant as Händler-App (PISP)
    participant ASPSP as Bank des Zahlers (ASPSP)

    PSU->>Merchant: Wählt "Zahlen per Banküberweisung"
    Merchant->>ASPSP: POST /v1/payments (Payment Initiation Request)
    ASPSP-->>Merchant: HTTP 201 – paymentId + Redirect-URL (SCA)
    Merchant->>PSU: Weiterleitung zur Bank-SCA-Seite
    PSU->>ASPSP: SCA-Authentifizierung (z.B. TAN-Eingabe)
    ASPSP-->>PSU: Autorisierung erfolgreich
    ASPSP->>Merchant: Callback – Zahlungsstatus: ACCP
    Merchant-->>PSU: Bestellbestätigung angezeigt
    ASPSP->>ASPSP: Ausführung der Zahlung (SCT/SCT Inst.)
    ASPSP->>Merchant: Statusupdate – ACSC (Settlement Complete)
```

## Häufige Missverständnisse

**Missverständnis 1: „PSD2 bedeutet, dass jeder auf Bankdaten zugreifen kann."**
Richtigstellung: Jeder Zugriff erfordert die ausdrückliche und informierte Einwilligung des
Kontoinhabers (PSU). TPPs benötigen zudem eine Zulassung als AISP oder PISP durch eine nationale
Aufsichtsbehörde (BaFin, FCA etc.) und müssen im EBA-Register gelistet sein.

**Missverständnis 2: „Der PISP hält kurzzeitig Kundengelder beim Zahlungsauslösen."**
Richtigstellung: Ein PISP darf zu keinem Zeitpunkt Kundengeld halten oder empfangen. Der
Zahlungsauftrag wird direkt zwischen dem Konto des Zahlers und dem Empfänger ausgeführt. Der
PISP ist lediglich der technische Auslöser – er ist kein Zahlungsempfänger.

**Missverständnis 3: „Berlin Group NextGenPSD2 ist ein einheitlicher, EU-weit verbindlicher Standard."**
Richtigstellung: Der Berlin-Group-Standard ist eine Empfehlung, kein regulatorisch erzwungener
EU-Standard. Die PSD2 legt lediglich die funktionalen Anforderungen fest; die konkrete technische
Umsetzung obliegt den ASPSP. Dies führt in der Praxis zu erheblichen Interoperabilitätsproblemen,
da Banken unterschiedliche Varianten implementieren.

## Querverweise

- Voraussetzung: [SEPA-Grundlagen](../stufe-3-sepa/sepa-ueberblick.md)
- Vertiefung: [Request to Pay](./request-to-pay.md)
- Verwandte Themen: [Wallet-Systeme](./wallet-systeme.md), [ISO 20022 Vollmigration](./iso20022-vollmigration.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [PSD2 – Richtlinie EU 2015/2366](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [Berlin Group NextGenPSD2 Framework](https://www.berlin-group.org/nextgenpsd2-downloads) | Technischer Standard | ⭐⭐⭐⭐⭐ |
| [EBA RTS on SCA (EU 2018/389)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32018R0389) | Regulatorische Technische Standards | ⭐⭐⭐⭐⭐ |
| [Open Banking UK – API Specifications](https://standards.openbanking.org.uk/) | Technische Spezifikation | ⭐⭐⭐⭐ |
| [EBA Register of Payment Institutions](https://euclid.eba.europa.eu/register/) | Aufsichtsdatenbank | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche drei API-Typen definiert die PSD2, und welche lizenzpflichtigen Rollen (TPP-Typen) sind ihnen
   jeweils zugeordnet?
2. Warum darf ein PISP zu keinem Zeitpunkt Kundengeld halten, und welche regulatorische Anforderung
   sichert dies ab?
3. Unter welchen Voraussetzungen darf ein AISP ohne erneute SCA auf Kontotransaktionen zugreifen,
   und welche zeitliche Begrenzung gilt?
4. Worin unterscheiden sich der Berlin-Group-NextGenPSD2-Standard und der britische Open-Banking-Standard
   konzeptionell, und welche praktischen Konsequenzen hat das für die Interoperabilität?
5. Beschreibe den vollständigen Ablauf einer PISP-Zahlungsauslösung von der Initiierung bis zur
   Zahlungsbestätigung an den Händler.
