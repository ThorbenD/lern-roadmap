---
title: "Open Finance — Finanzdaten jenseits des Kontos"
stufe: 6
kategorie: "Neue Zahlungswege"
status: "neu"
letzte_pruefung: "2026-05-05"
quellen:
  - "Europäische Kommission — FIDA-Verordnungsvorschlag (COM/2023/360)"
  - "Open Banking Europe — Open Finance Framework"
  - "EBA Discussion Paper on Open Finance (2022)"
verwandte_themen:
  - "./open-banking-apis.md"
  - "../stufe-5-compliance/fida-psr.md"
  - "./request-to-pay.md"
---

# Open Finance — Finanzdaten jenseits des Kontos

## Lernziel

> - Open Finance von Open Banking konzeptionell abgrenzen.
> - Den FIDA-Rahmen und das Financial Data Access Scheme erklären.
> - Praxisanwendungen von Open Finance beschreiben.

## Einordnung

**Open Banking** (PSD2) öffnet Zahlungskonten für Dritte. **Open Finance** weitet dieses Prinzip auf **alle Finanzdaten** aus — Versicherungen, Investmentdepots, Altersvorsorge, Kredite. In der EU wird Open Finance durch **FIDA** (Financial Data Access Regulation) geregelt.

## Inhalt

### Evolution: Von Open Banking zu Open Finance

```
Open Banking (PSD2)
  └─ Zahlungskonten: Kontostand, Transaktionen, Initiierung

Open Finance (FIDA)
  ├─ Zahlungskonten (wie PSD2)
  ├─ Sparkonten & Festgelder
  ├─ Wertpapierdepots & Fonds
  ├─ Kredite & Hypotheken
  ├─ Versicherungsverträge
  └─ Betriebliche & private Altersvorsorge
```

### Anwendungsfälle

| Use Case | Beschreibung |
|---|---|
| **Personal Finance Manager** | Alle Konten, Depots, Versicherungen in einer App — automatisch kategorisiert |
| **Hypothekenantrag in Echtzeit** | Bank liest Depot- und Einkommensdaten mit Einwilligung sofort aus |
| **Versicherungsvergleich** | Vergleichsportal erhält automatisch aktuelle Policendaten |
| **Rental Income Scoring** | FinTech berechnet Bonität auf Basis realer Einnahmen aus mehreren Quellen |
| **Rentenplanung** | bAV-Anwartschaften, Riester, Depot — konsolidiertes Bild |

### Financial Data Access Scheme (FDAS)

FIDA schreibt vor, dass Dateninhaber (Banken, Versicherer) und Datennutzer (FinTechs, Vergleichsportale) einem **FDAS** beitreten. Das FDAS definiert:
- Datenformat-Standards
- Vergütungsregeln (Dateninhaber dürfen eine faire Vergütung verlangen)
- Haftungsregeln
- Zertifizierungsanforderungen

Unterschied zu Open Banking: **Vergütung ist erlaubt** — Banken müssen Daten nicht kostenlos wie Kontodaten bereitstellen.

## Häufige Missverständnisse

**„Open Finance ist nur Open Banking mit mehr Datenpunkten."** FIDA schafft ein neues Governance-System mit eigenen Scheme-Verträgen. Die technische Ähnlichkeit (REST-APIs) verbirgt die rechtliche Komplexität.

**„Kunden verlieren die Kontrolle über ihre Daten."** FIDA setzt auf explizite Einwilligung (Permission Dashboard), Protokollierung aller Zugriffe und Widerrufsmöglichkeit jederzeit.

## Querverweise

- Voraussetzung: [Open Banking APIs](./open-banking-apis.md)
- Regulierung: [PSR & FIDA](../stufe-5-compliance/fida-psr.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [FIDA-Verordnungsvorschlag](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=COM:2023:360:FIN) | EU-Gesetzgebung | ⭐⭐⭐⭐⭐ |
| [EBA Discussion Paper Open Finance](https://www.eba.europa.eu/publications-and-media/press-releases/eba-publishes-discussion-paper-open-finance) | Aufsicht | ⭐⭐⭐⭐ |
| [Open Banking Europe Framework](https://www.openbankingeurope.eu/) | Branchenpublikation | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche Finanzdaten sind durch FIDA zusätzlich gegenüber PSD2 erfasst?
2. Warum ist im FIDA-Rahmen eine Vergütung für Datenzugang erlaubt, obwohl sie bei PSD2-Open-Banking verboten ist?
3. Welche neuen Geschäftsmodelle entstehen durch Open Finance, die mit Open Banking allein nicht möglich wären?
