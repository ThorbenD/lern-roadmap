---
title: "Sanktionslisten-Screening"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EU-Sanktionsverordnungen (u.a. VO 765/2006, VO 269/2014, VO 833/2014)"
  - "OFAC — SDN List und OFAC Compliance Framework, 2023"
  - "BaFin Rundschreiben zu Finanzsanktionen und Embargos"
verwandte_themen:
  - "./kyc-cdd-edd.md"
  - "./verdachtsmeldungen.md"
  - "./zag-bafin-lizenztypen.md"
---

# Sanktionslisten-Screening

## Lernziel

> - Sanktionsregime (EU, OFAC, UN, HMT) und deren Verbindlichkeit für deutsche ZI einordnen.
> - Echtzeit-Transaktionsscreening und Stammdaten-Screening (Batch) abgrenzen.
> - False-Positive-Management (Fuzzy Matching, Whitelisting) erklären.

## Einordnung

Sanktionslisten-Screening ist von KYC/CDD konzeptionell zu trennen: KYC dient der Geldwäscheprävention; Sanktionsscreening setzt EU-Verordnungen und Außenwirtschaftsrecht um — Verstoß → zivilrechtliche Nichtigkeit und Strafbarkeit.

## Inhalt

### Sanktionsregime

| Regime | Rechtsgrundlage | Verbindlichkeit |
|---|---|---|
| **EU-Sanktionen** | EU-Verordnungen (z.B. VO 269/2014, 833/2014) | Direkt, kein Umsetzungsakt |
| **OFAC (USA)** | SDN-Liste + Secondary Sanctions | Extraterritorial via USD-Korrespondenz |
| **UN** | UN-Sicherheitsrat Kapitel VII | Über EU-Umsetzung bindend |
| **HMT (UK)** | UK Sanctions List (post-Brexit) | Für UK-Filialen / UK-Geschäft |

**EU Consolidated Financial Sanctions List (CFSL):** Zentrale Datenbank aller EU-gesanktionten Personen (abrufbar über EU Financial Sanctions Files-Portal).

### Echtzeit-Transaktionsscreening vs. Stammdaten-Screening

| Merkmal | Echtzeit (Transaktion) | Stammdaten (Batch) |
|---|---|---|
| Zeitpunkt | Vor/während Transaktionsverarbeitung | Täglich/wöchentlich |
| Auslöser | Jede Zahlung | Listenaktualisierung oder Zeitplan |
| Konsequenz bei Treffer | Sofortige Sperrung | Review-Prozess, Konteneinfrierung |
| Datenquellen | SWIFT-Felder (Name, BIC, Adresse) | CRM/KYC-Stammdaten |
| Latenz | Millisekunden | Stunden bis Tage |

**Screening-Felder SWIFT MT103:** Field 50 (Auftraggeber), Field 56/57 (Intermediär/Empfänger-Bank), Field 59 (Begünstigter), Field 70 (Verwendungszweck — Dual-Use-Güter).

### False-Positive-Management

95–99% aller Screening-Alerts sind False Positives. Methoden zur Reduktion:

- **Fuzzy Matching:** Levenshtein-Distanz, Soundex — ähnlich klingende Namen zuordnen. Schwellenwert risikoadjustiert kalibrieren
- **Whitelisting:** Geprüfte Kombinationen (Name + IBAN + BIC) in Whitelist pflegen
- **Disambiguierung:** Geburtsdatum, Staatsangehörigkeit, Adresse reduzieren False Positives

**Regulatorische Anforderung:** BaFin erwartet Dokumentation und Kalibrierungsanpassung bei systematisch zu niedrigen Erkennungsquoten.

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Eingehende Zahlung]) --> B[Feldextraktion<br/>Auftraggeber, Begünstigter,<br/>Verwendungszweck]
    B --> C[Screening gegen<br/>EU / OFAC / UN / HMT]
    C --> D{Treffer?}
    D -->|Kein Treffer| E[Freigabe]
    D -->|Möglicher Treffer| F[Automatische<br/>Disambiguierung]
    F --> G{Disambiguierung<br/>erfolgreich?}
    G -->|Ja — kein Match| E
    G -->|Nein — unklar| H[Manuelle Prüfung<br/>Compliance-Team]
    H --> I{Echter Treffer?}
    I -->|Nein| J[Freigabe +<br/>Whitelist-Eintrag]
    I -->|Ja| K[Transaktion sperren<br/>Vermögen einfrieren]
    K --> L[Meldung an<br/>BaFin / OFAC]
    L --> M[Dokumentation<br/>§ 8 GwG: 5 Jahre]
    J --> N([Zahlung ausgeführt])
    E --> N
```

## Häufige Missverständnisse

**„Sanktionslisten-Screening ist dasselbe wie AML-Monitoring."** AML-Monitoring erkennt Geldwäschemuster → GwG-Meldung an FIU. Sanktionsscreening prüft auf Listentreffer → Einfrierung + Meldung an Behörde (z.B. Bundesbank). Unabhängig voneinander.

**„OFAC SDN-Liste ist nur für US-Institute relevant."** Durch USD-Korrespondenz und extraterritoriale Secondary Sanctions trifft die SDN-Liste praktisch alle international aktiven Institute, die USD abwickeln.

## Querverweise

- Voraussetzung: [KYC, CDD & EDD](./kyc-cdd-edd.md)
- Vertiefung: [Verdachtsmeldungen (STR/SAR)](./verdachtsmeldungen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU Financial Sanctions Files](https://data.europa.eu/data/datasets/consolidated-list-of-persons-groups-and-entities-subject-to-eu-financial-sanctions) | Behördendatenbank | ⭐⭐⭐⭐⭐ |
| [OFAC SDN List & Compliance Framework](https://ofac.treasury.gov/specially-designated-nationals-and-blocked-persons-list-sdn-human-readable-lists) | Behördendatenbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche vier Sanktionsregime müssen deutsche Zahlungsdienstleister beachten?
2. Was unterscheidet Echtzeit-Transaktionsscreening von Stammdaten-Screening?
3. Was ist ein False Positive im Sanktions-Screening, und welche Methoden reduzieren die Rate?
