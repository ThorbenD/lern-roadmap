---
title: "Wallet-Systeme (Apple Pay, Google Pay)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EMVCo Payment Tokenisation Specification – Technical Framework v2.0"
  - "Mastercard Digital Enablement Service (MDES) Technical Documentation"
  - "Apple Pay Developer Guide – Apple Developer Documentation"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./digitaler-euro-cbdc.md"
  - "./bnpl-struktur.md"
---

# Wallet-Systeme (Apple Pay, Google Pay)

## Lernziel

> - Den EMV-Tokenisierungsprozess erklären und den Unterschied zwischen PAN und Device Account Number
>   (DAN/DPAN) beschreiben.
> - Die Architektur von Apple Pay (Secure Element) und Google Pay (HCE) technisch abgrenzen und die
>   sicherheitsrelevanten Implikationen benennen.
> - Die Rollen von Token Service Provider (TSP), Issuer, und Wallet-Anbieter im Zahlungsfluss zuordnen.
> - Open-Banking-Wallets von scheme-basierten Wallets unterscheiden und typische Anwendungsszenarien
>   beschreiben.

## Einordnung

Mobile-Payment-Wallets wie Apple Pay und Google Pay haben sich in Europa und weltweit als dominante
kontaktlose Zahlungsmethode etabliert. Technisch basieren sie auf der NFC-Technologie (Near Field
Communication) und dem EMV-Tokenisierungsstandard, der Kartendaten durch Einmaltoken ersetzt und so
das Diebstahl- und Skimming-Risiko eliminiert. Die Marktmacht der großen Wallet-Anbieter (Apple, Google,
Samsung) hat zu regulatorischen Diskussionen geführt – insbesondere über den NFC-Zugang für
Drittanbieter und die Öffnung des Secure Elements, die 2024 mit dem EU Digital Markets Act adressiert
wurden.

## Inhalt

### Technische Grundlage: NFC und EMV-Tokenisierung

**NFC (Near Field Communication):**
Kommunikationstechnologie auf 13,56 MHz für kontaktlose Datenübertragung bei wenigen Zentimetern
Abstand. ISO/IEC 14443 definiert die Schnittstelle. NFC-Transaktionen an POS-Terminals folgen dem
EMV-Contactless-Protokoll (Mastercard PayPass / Visa PayWave).

**EMV Payment Tokenisation Standard (EMVCo):**
Ersetzt die Primäre Kontonummer (PAN) durch einen Token – die Device Account Number (DAN) oder
auch DPAN (Device PAN). Der Token hat dasselbe Format wie eine Kreditkartennummer (16 Stellen,
Luhn-geprüft), ist aber nur für ein bestimmtes Gerät, einen Kanal (In-Store, E-Commerce) und
einen Händler gültig. Wird der Token kompromittiert, ist keine echte Kartennummer gefährdet.

**Token Service Provider (TSP):**
Betrieben von den Kartennetzwerken:
- **Mastercard MDES** (Mastercard Digital Enablement Service)
- **Visa VTS** (Visa Token Service)
- **Amex AETS** (Amex Expresspay Tokenisation Service)

Der TSP verwaltet die Zuordnung Token ↔ PAN und autorisiert die Entokenisierung beim Settlement.

### Unterschied PAN vs. Device Account Number (DAN/DPAN)

| Merkmal | PAN (Primary Account Number) | DPAN (Device PAN / Token) |
|---|---|---|
| Gültigkeit | Dauerhaft, bis Kartenablauf | Gerätespezifisch, widerrufbar |
| Verwendungsbereich | Universal | Eingeschränkt (Gerät/Kanal/Händler) |
| Bei Kompromittierung | Karte muss gesperrt werden | Token wird gesperrt, PAN bleibt aktiv |
| Speicherort | Karte, Händler-Systeme | Secure Element / Cloud |
| Sichtbarkeit für Händler | Ja (klassische Kartenzahlung) | Nein (Händler sieht nur Token) |

### Apple Pay Architektur

Apple Pay nutzt ein hardwarebasiertes Sicherheitsmodell:

**Secure Element (SE):**
Ein dedizierter, von iOS isolierter Chip auf iPhone/Apple Watch. Enthält die DPAN und kryptografischen
Schlüssel. Kein App-Zugriff möglich – auch Apple hat keinen Zugriff auf die im SE gespeicherten Daten.

**Apple Pay Server:**
Verwaltet Kartenprovisioning und Geräteverifikation. Kommuniziert mit dem Issuer und dem TSP während
der Tokenisierung. Übermittelt einen Cryptogram (Application Cryptogram) pro Transaktion.

**Zahlungsablauf:**
1. Nutzer hält iPhone ans Terminal (Face ID / Touch ID als SCA)
2. Secure Element generiert transaktionsspezifisches Kryptogramm (ARQC)
3. Terminal sendet Token + Kryptogramm an Acquirer
4. Acquirer leitet an TSP (MDES/VTS) weiter → Detokenisierung → Issuer-Autorisierung
5. Autorisierungsantwort zurück in < 3 Sekunden

### Google Pay Architektur: HCE vs. Secure Element

Google Pay unterstützt zwei technische Ansätze:

**Host Card Emulation (HCE):**
Die Kartenemulation findet in Software auf dem Android-Betriebssystem statt, nicht in einem dedizierten
Chip. Das DPAN und die Kryptogramme werden in der Cloud (Token Management System des TSP) verwaltet.
Sicherheitsniveau: Abhängig von der Android-Betriebssystemsicherheit; Token sind "limited-use keys"
(LUK) mit kurzer Gültigkeitsdauer.

**Secure Element (Hardware-basiert):**
Einige Android-Geräte unterstützen auch SE-basiertes NFC-Payment (z. B. Samsung Pay mit Samsung Secure
Element). Vergleichbar mit Apple Pay an Sicherheitsniveau.

**Unterschied zum Apple-Ansatz:**
Apple erlaubt ausschließlich SE-basierte NFC-Zahlung (bis 2024 nur für Apple Pay). Google Pay ermöglicht
durch HCE eine breitere Gerätebasis ohne SE-Voraussetzung, mit leicht reduziertem Sicherheitsniveau.

### Open Banking Wallets vs. Scheme-basierte Wallets

**Scheme-basierte Wallets** (Apple Pay, Google Pay, Samsung Pay):
Funktionieren auf Basis von Kartennetzwerken (Visa/Mastercard). Nutzen EMV-Tokenisierung. Geeignet
für In-Store-NFC-Zahlungen und E-Commerce. Verbreitung weltweit überall dort, wo EMV-Infrastruktur
vorhanden ist.

**Open-Banking-Wallets** (z. B. auf PISP-Basis):
Keine Karte erforderlich – direkte Kontoabbuchung via PSD2-PIS-Schnittstelle. Geringere Gebühren
(kein Interchange). Weniger verbreitet, da fehlende universelle Akzeptanz. Beispiele: iDEAL (NL),
Swish (SE), Bizum (ES) – oft national limitiert.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant User as Nutzer (iPhone)
    participant SE as Secure Element (Gerät)
    participant Terminal as POS Terminal
    participant Acquirer as Acquirer
    participant TSP as Token Service Provider (MDES/VTS)
    participant Issuer as Kartenherausgeber (Issuer)

    User->>SE: Face ID / Touch ID (SCA-Bestätigung)
    SE->>Terminal: NFC – DPAN + Cryptogram (ARQC)
    Terminal->>Acquirer: Autorisierungsanfrage (Token + Cryptogram)
    Acquirer->>TSP: Token-Lookup-Request
    TSP->>TSP: Detokenisierung: DPAN → PAN
    TSP->>Issuer: Autorisierungsanfrage mit echter PAN
    Issuer->>TSP: Autorisierungsantwort (Approved/Declined)
    TSP->>Acquirer: Antwort mit Token-Referenz
    Acquirer->>Terminal: Approved
    Terminal->>User: Zahlung bestätigt
```

## Häufige Missverständnisse

**Missverständnis 1: „Apple Pay speichert die echte Kreditkartennummer auf dem iPhone."**
Richtigstellung: Apple Pay speichert niemals die PAN auf dem Gerät. Im Secure Element wird
ausschließlich eine gerätespezifische Device Account Number (DPAN) gespeichert. Die echte
Kartennummer verbleibt beim Issuer und dem Token Service Provider. Auch Apple selbst hat keinen
Zugriff auf die DPAN im Secure Element.

**Missverständnis 2: „Google Pay ist unsicherer als Apple Pay, weil es eine App ist."**
Richtigstellung: Google Pay mit HCE (Host Card Emulation) ist zwar softwarebasierter als Apple Pay,
aber durch Limited-Use-Keys (LUK) mit kurzer Gültigkeitsdauer und transaktionsspezifische Kryptogramme
gesichert. Das reale Risiko ist begrenzt, da Token keine Rückschlüsse auf die PAN ermöglichen und
bei Kompromittierung sofort gesperrt werden können.

**Missverständnis 3: „Wallet-Zahlungen umgehen das Kartennetzwerk."**
Richtigstellung: Scheme-basierte Wallets (Apple Pay, Google Pay) nutzen weiterhin vollständig die
Visa/Mastercard-Netzwerke für Autorisierung und Settlement. Sie sind kein separates Zahlungssystem,
sondern ein sichererer Kanal für die Übermittlung von Kartenzahlungsdaten. Interchange Fees und
Settlement-Abläufe sind identisch mit klassischen Kartenzahlungen.

## Querverweise

- Voraussetzung: [Kartenzahlungssysteme Grundlagen](../stufe-2-karten/kartensysteme.md)
- Vertiefung: [Open Banking APIs](./open-banking-apis.md)
- Verwandte Themen: [Digitaler Euro](./digitaler-euro-cbdc.md), [BNPL-Struktur](./bnpl-struktur.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EMVCo Payment Tokenisation Specification v2.0](https://www.emvco.com/emv-technologies/payment-tokenisation/) | Technischer Standard | ⭐⭐⭐⭐⭐ |
| [Mastercard MDES Technical Documentation](https://developer.mastercard.com/mdes-digital-enablement/documentation/) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |
| [Apple Pay Developer Guide](https://developer.apple.com/apple-pay/) | Entwicklerdokumentation | ⭐⭐⭐⭐ |
| [Google Pay API Documentation](https://developers.google.com/pay/api) | Entwicklerdokumentation | ⭐⭐⭐⭐ |
| [EBA – Opinion on Virtual Currencies (2014)](https://www.eba.europa.eu/regulation-and-policy/other-topics/opinions-on-virtual-currencies) | EBA-Stellungnahme | ⭐⭐⭐ |

## Verständnisfragen

1. Was ist eine Device Account Number (DPAN), und warum ist die Tokenisierung ein Sicherheitsgewinn
   gegenüber der Übermittlung der echten PAN?
2. Erkläre den Unterschied zwischen Secure-Element-basiertem NFC-Payment (Apple Pay) und Host Card
   Emulation (Google Pay) aus technischer und sicherheitsbezogener Perspektive.
3. Welche Rollen spielen der Token Service Provider (TSP) und der Issuer im Autorisierungsprozess
   einer Wallet-Zahlung?
4. Welche regulatorische Entwicklung hat die Öffnung des NFC-Zugangs auf iOS für Drittanbieter
   erzwungen, und welche Auswirkungen hat das auf den Wettbewerb?
5. Warum haben Open-Banking-Wallets (PISP-basiert) trotz geringerer Gebühren eine geringere
   Marktdurchdringung als scheme-basierte Wallets?
