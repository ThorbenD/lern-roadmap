---
title: "EUDI Wallet — Europäische Digitale Identität im Zahlungsverkehr"
stufe: 5
kategorie: "Regulatorisches Umfeld"
status: "neu"
letzte_pruefung: "2026-05-05"
quellen:
  - "Verordnung (EU) 2024/1183 — eIDAS 2.0"
  - "Europäische Kommission — European Digital Identity Architecture Reference Framework (ARF) v1.4"
  - "EBA — Opinion on eIDAS 2 and payments (2024)"
verwandte_themen:
  - "./zag-bafin-lizenztypen.md"
  - "./kyc-cdd-edd.md"
  - "../stufe-6-modern/open-banking-apis.md"
---

# EUDI Wallet — Europäische Digitale Identität im Zahlungsverkehr

## Lernziel

> - Die rechtliche Grundlage (eIDAS 2.0) und den Geltungsbereich des EUDI Wallet erklären.
> - Den Bezug zwischen EUDI Wallet, SCA (PSD2) und KYC-Onboarding beschreiben.
> - Einschätzen, welche Auswirkungen EUDI Wallet auf PSPs und Open Banking hat.

## Einordnung

Das **European Digital Identity (EUDI) Wallet** ist das Ergebnis der eIDAS-2.0-Reform (Verordnung EU 2024/1183). Jeder EU-Bürger und jede in der EU ansässige Person soll bis 2026 Zugang zu einer staatlich zertifizierten digitalen Identitätsbrieftasche erhalten — auf dem Smartphone.

Im Zahlungsverkehr ist EUDI Wallet relevant für:
- **KYC-Onboarding** (Verifikation ohne erneutes Vorlegen von Dokumenten)
- **Starke Kundenauthentifizierung (SCA)** als zertifiziertes Authentifizierungsmittel
- **Open Banking Login** (Ersatz für Redirect-Flows)
- **Behördliche Zahlungen** (ID-linked Transfers)

## Inhalt

### Aufbau und Bestandteile

| Komponente | Beschreibung |
|---|---|
| **PID** (Person Identification Data) | Staatlich ausgestellter Identitätskern (Name, Geburtsdatum, Nationalität) |
| **QEAA** | Qualifizierte elektronische Attributsbescheinigung (z. B. Führerschein, Abschluss) |
| **EAA** | Nicht qualifizierte Attestierungen (Kundenstatus, Bonität) |
| **Wallet Provider** | Öffentlicher oder privat zugelassener Anbieter der Wallet-App |

### Relevanz für Zahlungsdienstleister

**KYC-Vereinfachung:** Ein Kunde kann per EUDI Wallet seine Identität gegenüber einer Bank nachweisen, ohne Ausweiskopien einzusenden. Die Bank vertrauut der staatlich signierten PID-Attestierung.

**SCA-Konformität:** eIDAS-2.0-Wallet gilt als SCA-Instrument der höchsten Vertrauensstufe (LoA High) — relevant für PSD3/PSR-Anforderungen.

**Open Banking:** Statt proprietärem Redirect-Login kann ein API-Konsument einen EUDI-Wallet-basierten OAuth2-Flow verwenden.

### Zeitplan (EU)

| Meilenstein | Datum |
|---|---|
| eIDAS 2.0 in Kraft | Mai 2024 |
| Pilotprojekte (Large Scale Pilots) | 2023–2025 |
| Pflicht zur Wallet-Akzeptanz (öffentliche Dienste) | Spätestens 2026 |
| Freiwillige Nutzung für Private | Ab Wallet-Launch der Mitgliedsstaaten |

## Häufige Missverständnisse

**„EUDI Wallet ist eine Zahlungs-App."** EUDI ist primär eine Identitätslösung, keine Payment-Wallet. Zahlungen werden durch sie ermöglicht (Authentifizierung, KYC), aber nicht direkt ausgeführt.

**„EUDI Wallet macht Banken überflüssig."** Im Gegenteil: Banken profitieren von vereinfachtem KYC-Onboarding und können EUDI als SCA-Instrument in ihre Prozesse integrieren.

## Querverweise

- Voraussetzung: [KYC, CDD & EDD](./kyc-cdd-edd.md)
- Regulatorischer Kontext: [ZAG & BaFin-Lizenztypen](./zag-bafin-lizenztypen.md)
- Anwendungsfall: [Open Banking APIs](../stufe-6-modern/open-banking-apis.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [eIDAS 2.0 Verordnung EU 2024/1183](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1183) | EU-Recht | ⭐⭐⭐⭐⭐ |
| [EUDI ARF v1.4](https://github.com/eu-digital-identity-wallet/eudi-doc-architecture-and-reference-framework) | Technische Spezifikation | ⭐⭐⭐⭐⭐ |
| [EBA Opinion on eIDAS 2](https://www.eba.europa.eu/publications-and-media/press-releases/eba-publishes-opinion-identification-and-verification-solutions) | Aufsicht | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen PID und QEAA im EUDI-Wallet-Kontext?
2. Warum gilt ein EUDI Wallet als SCA-konformes Authentifizierungsmittel nach PSD?
3. Welche Vorteile entstehen für Banken beim KYC-Onboarding durch EUDI Wallet?
