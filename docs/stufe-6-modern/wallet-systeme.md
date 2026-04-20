---
title: "Wallet-Systeme (Apple Pay, Google Pay)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EMVCo Payment Tokenisation Specification – Technical Framework v2.0"
  - "Mastercard Digital Enablement Service (MDES) Technical Documentation"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./digitaler-euro-cbdc.md"
  - "./bnpl-struktur.md"
---

# Wallet-Systeme (Apple Pay, Google Pay)

## Lernziel

> - Den EMV-Tokenisierungsprozess und den Unterschied PAN vs. Device Account Number (DPAN) erklären.
> - Apple Pay (Secure Element) und Google Pay (HCE) technisch abgrenzen.
> - Die Rollen Token Service Provider (TSP), Issuer und Wallet-Anbieter im Zahlungsfluss beschreiben.

## Einordnung

Mobile Wallets basieren auf NFC (ISO/IEC 14443) und **EMV-Tokenisierung**: Die PAN wird durch eine gerätespezifische DPAN ersetzt — wird der Token kompromittiert, bleibt die echte Kartennummer geschützt.

## Inhalt

### PAN vs. DPAN

| Merkmal | PAN | DPAN (Device PAN / Token) |
|---|---|---|
| Gültigkeit | Dauerhaft bis Kartenablauf | Gerätespezifisch, widerrufbar |
| Verwendungsbereich | Universal | Eingeschränkt (Gerät/Kanal) |
| Bei Kompromittierung | Karte sperren | Token sperren, PAN aktiv |
| Sichtbarkeit für Händler | Ja | Nein |

**TSP (Token Service Provider):** MDES (Mastercard), VTS (Visa), AETS (Amex) — verwalten Token↔PAN-Zuordnung und autorisieren Detokenisierung beim Settlement.

### Apple Pay vs. Google Pay

| Merkmal | Apple Pay | Google Pay (HCE) |
|---|---|---|
| Sicherheitsmodell | Hardware Secure Element (SE) | Software (Android OS) + Limited-Use-Keys |
| Apple-Zugriff auf DPAN | Kein Zugriff | Cloud-TSP hält Tokens |
| SCA | Face ID / Touch ID | Android-Entsperrung |
| NFC-Öffnung | Bis 2024 nur Apple Pay; DMA erzwang Öffnung für Dritte | Offen |

**Open-Banking-Wallets** (iDEAL, Swish, Bizum): Direkte Kontoabbuchung via PSD2-PIS — keine Karte, geringere Gebühren, aber national begrenzte Akzeptanz.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant User as Nutzer (iPhone)
    participant SE as Secure Element
    participant Terminal as POS Terminal
    participant Acquirer as Acquirer
    participant TSP as TSP (MDES/VTS)
    participant Issuer as Issuer

    User->>SE: Face ID (SCA)
    SE->>Terminal: NFC – DPAN + Cryptogram (ARQC)
    Terminal->>Acquirer: Autorisierungsanfrage
    Acquirer->>TSP: Token-Lookup
    TSP->>Issuer: Anfrage mit echter PAN
    Issuer->>TSP: Approved
    TSP->>Acquirer: Antwort
    Acquirer->>Terminal: Approved
```

## Häufige Missverständnisse

**„Apple Pay speichert die echte Kreditkartennummer auf dem iPhone."** Im Secure Element wird ausschließlich die DPAN gespeichert. Apple selbst hat keinen Zugriff auf die DPAN.

**„Wallet-Zahlungen umgehen das Kartennetzwerk."** Scheme-basierte Wallets nutzen vollständig Visa/Mastercard — Interchange Fees und Settlement-Abläufe sind identisch mit klassischen Kartenzahlungen.

## Querverweise

- Vertiefung: [Open Banking APIs](./open-banking-apis.md)
- Verwandte Themen: [Digitaler Euro](./digitaler-euro-cbdc.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EMVCo Tokenisation Spec v2.0](https://www.emvco.com/emv-technologies/payment-tokenisation/) | Technischer Standard | ⭐⭐⭐⭐⭐ |
| [Mastercard MDES Documentation](https://developer.mastercard.com/mdes-digital-enablement/documentation/) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist eine DPAN, und warum ist EMV-Tokenisierung ein Sicherheitsgewinn gegenüber der PAN-Übermittlung?
2. Erkläre den Unterschied zwischen Apple Pay (SE) und Google Pay (HCE) — technisch und sicherheitsbezogen.
3. Welche regulatorische Entwicklung erzwang die NFC-Öffnung auf iOS für Drittanbieter?
