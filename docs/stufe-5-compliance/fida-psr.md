---
title: "PSR & FIDA — Neue EU-Regulierung für Zahlungsdienste und Finanzdaten"
stufe: 5
kategorie: "Regulatorisches Umfeld"
status: "neu"
letzte_pruefung: "2026-05-05"
quellen:
  - "Europäische Kommission — Vorschlag PSR (COM/2023/366)"
  - "Europäische Kommission — Vorschlag FIDA (COM/2023/360)"
  - "EBA — Response to FIDA Consultation (2024)"
verwandte_themen:
  - "../stufe-3-europa/psd2-psd3.md"
  - "./zag-bafin-lizenztypen.md"
  - "../stufe-6-modern/open-banking-apis.md"
---

# PSR & FIDA — Neue EU-Regulierung für Zahlungsdienste und Finanzdaten

## Lernziel

> - Den Unterschied zwischen PSR (Verordnung) und PSD3 (Richtlinie) erklären.
> - Den Geltungsbereich von FIDA und das Konzept „Financial Data Access" beschreiben.
> - Einschätzen, welche Pflichten PSR und FIDA für Banken und FinTechs schaffen.

## Einordnung

Im Juni 2023 veröffentlichte die Europäische Kommission ein **duales Regulierungspaket**:

| Instrument | Kürzel | Typ | Thema |
|---|---|---|---|
| Payment Services Regulation | **PSR** | EU-Verordnung (direkt geltend) | Zahlungsdienste (ersetzt PSD2-Teile) |
| Payment Services Directive 3 | **PSD3** | EU-Richtlinie (Umsetzung nötig) | Rahmenbedingungen, Lizenzierung |
| Financial Data Access Regulation | **FIDA** | EU-Verordnung (direkt geltend) | Finanzielle Datenweitergabe |

PSR und PSD3 sind **komplementär** — PSD3 setzt den Rahmen, PSR enthält die operativen Regeln (SCA, Open-Banking-APIs, Fraud-Liability). FIDA geht weiter als Open Banking und öffnet alle Finanzdaten.

## Inhalt

### PSR — Was ist neu gegenüber PSD2?

**Stärkere SCA-Regeln:**
- Verlinkung jeder Transaktion mit Betrag und Empfänger (Dynamic Linking)
- Keine SCA-Ausnahmen mehr für Low-Value-Transaktionen über KI-Scoring ohne explizite Zulassung

**Open Banking:**
- APIs müssen kostenlos und auf Dedicated-Interface-Basis bereitgestellt werden
- Fallback-Interface (Screen Scraping) wird verboten
- Neue „Permission Dashboard" Pflicht für Endnutzer

**Fraud Liability:**
- Klare Haftungsregeln bei Authorized Push Payment (APP) Fraud
- PSPs müssen Echtzeit-Sanktionsprüfung und Kontonamensprüfung (Verification of Payee) implementieren

### FIDA — Financial Data Access

FIDA erweitert Open Banking auf **alle Finanzproduktdaten**:

| Datenkategorie | Beispiel |
|---|---|
| Zahlungskonten | Bereits durch PSD2 abgedeckt |
| Sparkonten & Einlagen | Kontostand, Zinssatz, Laufzeit |
| Investmentdepots | Wertpapierbestand, Performance |
| Versicherungen | Police, Prämie, Deckung |
| Kredite & Hypotheken | Saldo, Rate, Tilgungsplan |
| Betriebliche Altersvorsorge | Anwartschaft, Arbeitgeber |

**Financial Data Access Scheme (FDAS):** FIDA schreibt vor, dass Dateninhaber und Datennutzer einem FDAS beitreten müssen — ähnlich wie SEPA-Rulebooks, aber für Datenweitergabe.

## Häufige Missverständnisse

**„PSR ersetzt PSD2 vollständig."** PSR ist eine Verordnung, die direkt gilt — aber PSD3 als ergänzende Richtlinie muss trotzdem in nationales Recht umgesetzt werden. Beide Texte arbeiten zusammen.

**„FIDA ist nur Open Banking mit mehr Daten."** FIDA schafft ein komplett neues Governance-Modell (FDAS) mit bilateralen Datenweitergabeverträgen, Vergütungsregeln und Zertifizierungspflichten — strukturell aufwendiger als Open Banking.

## Querverweise

- Voraussetzung: [PSD2 & PSD3](../stufe-3-europa/psd2-psd3.md)
- Kontext: [ZAG & BaFin-Lizenztypen](./zag-bafin-lizenztypen.md)
- Praxis: [Open Banking APIs](../stufe-6-modern/open-banking-apis.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Kommissionsvorschlag PSR (COM/2023/366)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=COM:2023:366:FIN) | EU-Gesetzgebung | ⭐⭐⭐⭐⭐ |
| [Kommissionsvorschlag FIDA (COM/2023/360)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=COM:2023:360:FIN) | EU-Gesetzgebung | ⭐⭐⭐⭐⭐ |
| [EBA Q&A zu PSR/PSD3](https://www.eba.europa.eu/regulation-and-policy/payment-services-and-electronic-money) | Aufsicht | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum gibt es sowohl eine PSR (Verordnung) als auch eine PSD3 (Richtlinie) — was regelt jedes Instrument?
2. Was unterscheidet FIDA von PSD2-Open-Banking strukturell und inhaltlich?
3. Welche konkreten Änderungen bringt PSR für die SCA-Implementierung in Banken?
