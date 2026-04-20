---
title: "Open Banking & APIs (PSD2-Schnittstellen)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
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

> - Die drei PSD2-API-Typen AIS, PIS und CBPII abgrenzen und die Rollen AISP, PISP, ASPSP beschreiben.
> - Den PISP-Zahlungsauslösungsablauf im Sequenzdiagramm erklären.
> - Berlin Group NextGenPSD2 vom britischen Open Banking Standard abgrenzen.

## Einordnung

PSD2 (EU 2015/2366) verpflichtet Banken seit 2019, lizenzierte Drittdienstleister (TPP) per XS2A-Schnittstelle Zugang zu Zahlungskonten zu gewähren — mit Kundenzustimmung.

## Inhalt

### Drei API-Typen und Rollen

| Rolle | Typ | Funktion | Beispiel |
|---|---|---|---|
| ASPSP | Bank | Stellt XS2A-API bereit | Deutsche Bank, Sparkasse |
| AISP | AIS | Liest Kontodaten (90 Tage, dann erneute SCA) | Finanzguru |
| PISP | PIS | Löst Zahlung aus — hält **kein** Kundengeld | Klarna/SOFORT |
| CBPII | CoF | Bestätigt Deckung für kartenbasierte Zahlung | Kartenherausgeber |
| PSU | — | Kontoinhaber erteilt Zustimmung | Endkunde |

**SCA:** OAuth 2.0 + PKCE; jede PIS-Auslösung erfordert SCA (Ausnahmen: Trusted Beneficiary, Low-Value < 30 EUR).

### Berlin Group vs. Open Banking UK

| Merkmal | Berlin Group NextGenPSD2 | Open Banking UK |
|---|---|---|
| Verbindlichkeit | Empfehlung (kein EU-Pflichtstandard) | CMA-mandatiert (9 größte UK-Banken) |
| Interoperabilität | Variiert zwischen Banken | Einheitlich (FAPI-Profil) |
| Regulierung | PSD2 / EBA RTS | UK PSR 2017 (post-Brexit) |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant PSU as Zahler (PSU)
    participant Merchant as Händler-App (PISP)
    participant ASPSP as Bank des Zahlers (ASPSP)

    PSU->>Merchant: "Zahlen per Banküberweisung"
    Merchant->>ASPSP: POST /v1/payments (Payment Initiation)
    ASPSP-->>Merchant: HTTP 201 – paymentId + Redirect-URL
    Merchant->>PSU: Weiterleitung zur SCA-Seite
    PSU->>ASPSP: SCA (TAN/BiometriE)
    ASPSP->>Merchant: Callback – Status ACCP
    ASPSP->>Merchant: Statusupdate – ACSC (Settlement Complete)
```

## Häufige Missverständnisse

**„PSD2 bedeutet, dass jeder auf Bankdaten zugreifen kann."** TPPs benötigen Zulassung als AISP/PISP durch Aufsichtsbehörde (BaFin, FCA) und EBA-Registrierung. Zugriff nur mit ausdrücklicher PSU-Zustimmung.

**„Berlin Group NextGenPSD2 ist EU-weit verbindlich."** Der Standard ist eine Empfehlung — PSD2 legt nur funktionale Anforderungen fest. Unterschiedliche Implementierungen schaffen Interoperabilitätsprobleme in der Praxis.

## Querverweise

- Vertiefung: [Request to Pay](./request-to-pay.md)
- Verwandte Themen: [Wallet-Systeme](./wallet-systeme.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [PSD2 – EU 2015/2366](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [Berlin Group NextGenPSD2](https://www.berlin-group.org/nextgenpsd2-downloads) | Technischer Standard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche drei API-Typen definiert PSD2, und warum darf ein PISP zu keinem Zeitpunkt Kundengeld halten?
2. Unter welchen Voraussetzungen kann ein AISP ohne erneute SCA auf Kontotransaktionen zugreifen?
3. Worin unterscheiden sich Berlin Group NextGenPSD2 und britischer Open-Banking-Standard, und welche praktischen Folgen hat das?
